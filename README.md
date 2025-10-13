# Kube Credential Management System

A microservices-based credential management system built with Node.js, TypeScript, and Next.js. The system provides secure credential issuance and verification services with a modern web interface.

## 🏗️ Architecture

The system consists of three main components:

- **Frontend**: Next.js application with TypeScript and Tailwind CSS
- **Credential Issuance Service**: REST API for issuing digital credentials
- **Credential Verification Service**: REST API for verifying issued credentials

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- Docker and Docker Compose
- MongoDB database (local or cloud)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kube-credential
   ```

2. **Set up environment variables**
   ```bash
   # Create .env file in the root directory
   echo "MONGODB_URL=mongodb://localhost:27017/kube-credentials" > .env
   ```

3. **Start all services**
   ```bash
   docker compose up --build -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3010
   - Issuance API: http://localhost:3011
   - Verification API: http://localhost:3012

### Health Checks

Verify all services are running:
```bash
curl http://localhost:3011/health  # Issuance service
curl http://localhost:3012/health  # Verification service
```

## 🧪 Testing

### Run Unit Tests

**Issuance Service:**
```bash
cd services/credential-issuance
npm install
npm test
```

**Verification Service:**
```bash
cd services/credential-verification
npm install
npm test
```

### Test Coverage
```bash
npm run test:coverage
```

## 📡 API Documentation

### Credential Issuance API

**POST** `/api/credential/issue`

Issue a new credential for a holder.

**Request Body:**
```json
{
  "holderName": "John Doe",
  "holderEmail": "john.doe@example.com",
  "issuerName": "University of Technology",
  "credentialType": "BachelorDegree",
  "expiresAt": "2025-12-31T23:59:59.000Z" // Optional
}
```

**Supported Credential Types:**
- `BachelorDegree`
- `MasterDegree`
- `PhD`
- `Diploma`
- `SecondaryDegree`

**Response:**
```json
{
  "success": true,
  "isAlreadyExist": false,
  "message": "credential issued by worker-123",
  "data": {
    "holderEmail": "john.doe@example.com",
    "credentialType": "BachelorDegree"
  }
}
```

### Credential Verification API

**POST** `/api/credential/verify`

Verify an existing credential.

**Request Body:**
```json
{
  "holderEmail": "john.doe@example.com",
  "credentialType": "BachelorDegree"
}
```

**Response (Valid Credential):**
```json
{
  "success": true,
  "message": "Credential verified successfully. Issued by worker-456 on 2024-01-01T00:00:00.000Z",
  "data": {
    "credentialId": "cred-123",
    "holderEmail": "john.doe@example.com",
    "credentialType": "BachelorDegree",
    "issuedAt": "2024-01-01T00:00:00.000Z",
    "expiresAt": "2025-01-01T00:00:00.000Z",
    "workerId": "worker-456",
    "verifiedAt": "2024-12-20T10:30:00.000Z"
  }
}
```

## 🚢 Production Deployment

### AWS EC2 Deployment

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - t3.medium or larger
   - Security groups: HTTP (80), HTTPS (443), SSH (22)

2. **Connect and Install Dependencies**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Docker
   sudo apt install -y docker.io docker-compose-v2
   sudo usermod -aG docker ubuntu
   sudo systemctl enable docker
   sudo systemctl start docker
   ```

3. **Transfer Application**
   ```bash
   # From your local machine
   scp -i your-key.pem -r . ubuntu@your-ec2-ip:~/kube-credential
   ```

4. **Configure Environment**
   ```bash
   # On EC2 instance
   cd ~/kube-credential
   echo "MONGODB_URL=your-mongodb-connection-string" > .env
   ```

5. **Deploy**
   ```bash
   docker compose up --build -d
   ```

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `MONGODB_URL` | MongoDB connection string | - | ✅ |
| `PORT` | Service port (auto-configured) | 3011/3012 | ❌ |
| `NODE_ENV` | Environment mode | development | ❌ |
| `WORKER_ID` | Worker identifier | auto-generated | ❌ |

## 🔧 Configuration

### Port Configuration

- **Frontend**: 3010 (external) → 3000 (container)
- **Issuance Service**: 3011 (external) → 3011 (container)
- **Verification Service**: 3012 (external) → 3012 (container)

### Database Schema

The system uses MongoDB with the following credential schema:

```typescript
interface Credential {
  credentialId: string;
  holderName: string;
  holderEmail: string;
  issuerName: string;
  credentialType: CredentialType;
  status: 'ACTIVE' | 'INACTIVE' | 'EXPIRED';
  issuedAt: Date;
  expiresAt: Date;
  workerId: string;
}
```

## 📋 Assumptions & Design Decisions

### Technical Assumptions

1. **Database**: MongoDB is used for credential storage with automatic expiration handling
2. **Authentication**: No authentication layer implemented - suitable for internal/trusted networks
3. **Credential Uniqueness**: One credential per holder email + credential type combination
4. **Expiration**: Default 1-year expiration if not specified
5. **Worker IDs**: Auto-generated for service identification and load balancing

### Business Logic Assumptions

1. **Credential Types**: Limited to educational credentials (degrees, diplomas)
2. **Verification**: Based on email + credential type matching
3. **Status Management**: Credentials are ACTIVE by default, can expire based on date
4. **Duplicate Prevention**: System prevents duplicate credentials for same holder/type

### Security Assumptions

1. **Network Security**: Services run in trusted network environment
2. **Input Validation**: Zod schemas validate all API inputs
3. **Error Handling**: Graceful error responses without sensitive data exposure
4. **CORS**: Enabled for cross-origin requests in development

### Scalability Assumptions

1. **Horizontal Scaling**: Services designed to run multiple instances
2. **Database Scaling**: MongoDB handles concurrent read/write operations
3. **Load Balancing**: Worker IDs support load balancer identification
4. **Stateless Design**: No session state stored in application memory

## 🔍 Monitoring & Troubleshooting

### Health Endpoints

- Issuance: `GET /health`
- Verification: `GET /health`

### Common Issues

1. **Port Conflicts**: Ensure ports 3010, 3011, 3012 are available
2. **MongoDB Connection**: Verify MONGODB_URL is accessible
3. **Docker Issues**: Check `docker ps` and `docker logs <container-name>`

### Logs

```bash
# View service logs
docker logs kube-credential-frontend
docker logs kube-credential-issue-service
docker logs kube-credential-verify-service
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add unit tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---

**Note**: This system is designed for educational and demonstration purposes. For production use, implement proper authentication, authorization, and security measures.