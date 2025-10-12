# Kube Credential Management System

A simple credential management system for issuing and verifying digital credentials.

## 🏗️ What It Does

- **Issue Credentials**: Create digital credentials for users
- **Verify Credentials**: Check if credentials are valid and not expired
- **Web Interface**: Simple UI to interact with the system

## 🚀 Quick Start

```bash
# Clone and start
git clone <repository-url>
cd kube-credential
docker compose up -d

# Access the app
# Frontend: http://localhost:3000
# Issue API: http://localhost:3001
# Verify API: http://localhost:3002
```

## 📋 System Overview

**3 Services + Database:**
- **Frontend** (Next.js) - Web interface
- **Issuance Service** (Express) - Creates credentials
- **Verification Service** (Express) - Validates credentials  
- **PostgreSQL** - Stores credential data

## 🛠️ Local Development

### Backend Services

#### Credential Issuance Service

```bash
cd services/credential-issuance
npm install
npm run dev
```

#### Credential Verification Service

```bash
cd services/credential-verification
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Database Setup

1. Start PostgreSQL:
```bash
docker run --name postgres-dev -e POSTGRES_PASSWORD=password -e POSTGRES_DB=kube_credential -p 5432:5432 -d postgres:15-alpine
```

2. Run Prisma migrations:
```bash
cd services/credential-issuance
npx prisma migrate dev
npx prisma generate

cd ../credential-verification
npx prisma migrate dev
npx prisma generate
```

## 📚 API Documentation

### Credential Issuance Service (Port 3001)

#### Issue Credential
```http
POST /api/credential/issue
Content-Type: application/json

{
  "holderName": "John Doe",
  "holderEmail": "john@example.com",
  "issuerName": "Acme Corp",
  "credentialType": "Certificate",
  "expiresAt": "2024-12-31T23:59:59.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "credential issued by worker-issuance-1",
  "data": {
    "credentialId": "uuid",
    "holderName": "John Doe",
    "issuedAt": "2024-01-01T00:00:00.000Z",
    "status": "ACTIVE",
    "expiresAt": "2024-12-31T23:59:59.000Z",
    "workerId": "worker-issuance-1"
  }
}
```

#### Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "credential-issuance",
  "workerId": "worker-issuance-1",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Credential Verification Service (Port 3004)

#### Verify Credential
```http
POST /api/verification/verify
Content-Type: application/json

{
  "credentialId": "uuid",
  "holderName": "John Doe",
  "holderEmail": "john@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "credential verified by worker-verification-1",
  "data": {
    "isValid": true,
    "credential": {
      "id": "uuid",
      "holderName": "John Doe",
      "holderEmail": "john@example.com",
      "issuerName": "Acme Corp",
      "credentialType": "Certificate",
      "issuedAt": "2024-01-01T00:00:00.000Z",
      "expiresAt": "2024-12-31T23:59:59.000Z",
      "status": "ACTIVE"
    },
    "verificationDetails": {
      "verifiedAt": "2024-01-01T00:00:00.000Z",
      "workerId": "worker-verification-1",
      "reason": "Valid credential"
    }
  }
}
```

#### Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "credential-verification",
  "workerId": "worker-verification-1",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🗄️ Database Schema

The system uses PostgreSQL with the following main entities:

### Credential
- `id`: UUID (Primary Key)
- `holderName`: String
- `holderEmail`: String
- `issuerName`: String
- `credentialType`: String
- `issuedAt`: DateTime
- `expiresAt`: DateTime
- `workerId`: String
- `statusId`: String (Foreign Key)

### Status
- `id`: String (Primary Key)
- `name`: String (ACTIVE, REVOKED, EXPIRED)

### Worker
- `id`: String (Primary Key)
- `status`: String

### VerificationLog
- `id`: UUID (Primary Key)
- `credentialId`: String (Foreign Key)
- `workerId`: String (Foreign Key)
- `verifiedAt`: DateTime
- `isValid`: Boolean
- `reason`: String

## 🔧 Configuration

### Environment Variables

#### Credential Issuance Service
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/kube_credential
PORT=3001
WORKER_ID=worker-issuance-1
NODE_ENV=production
```

#### Credential Verification Service
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/kube_credential
PORT=3004
WORKER_ID=worker-verification-1
NODE_ENV=production
```

#### Frontend
```env
CREDENTIAL_ISSUANCE_API=http://localhost:3001
CREDENTIAL_VERIFICATION_API=http://localhost:3004
PORT=3000
```

## 🐳 Docker Configuration

### Individual Service Builds

Build individual services:

```bash
# Credential Issuance Service
docker build -t credential-issuance ./services/credential-issuance

# Credential Verification Service
docker build -t credential-verification ./services/credential-verification

# Frontend
docker build -t kube-credential-frontend ./frontend
```

### Docker Compose Services

The `docker-compose.yml` includes:
- PostgreSQL database with health checks
- Both backend services with health checks
- Frontend application
- Proper service dependencies and networking

## 🧪 Testing

### Manual Testing

1. Start all services
2. Issue a credential via the issuance API
3. Verify the credential via the verification API
4. Check health endpoints

### Example Test Flow

```bash
# Issue a credential
curl -X POST http://localhost:3001/api/credential/issue \
  -H "Content-Type: application/json" \
  -d '{
    "holderName": "Test User",
    "holderEmail": "test@example.com",
    "issuerName": "Test Issuer",
    "credentialType": "Test Certificate",
    "expiresAt": "2024-12-31T23:59:59.000Z"
  }'

# Verify the credential (use the returned credentialId)
curl -X POST http://localhost:3004/api/verification/verify \
  -H "Content-Type: application/json" \
  -d '{
    "credentialId": "your-credential-id-here"
  }'
```

## 🚀 Deployment

### Production Deployment

1. Set up a PostgreSQL database
2. Configure environment variables for production
3. Build and deploy Docker images
4. Set up load balancing and monitoring

### Kubernetes Deployment

The application is designed to be Kubernetes-ready with:
- Health check endpoints for liveness/readiness probes
- Configurable worker IDs for pod identification
- Stateless service design
- External database configuration

## 🔒 Security Considerations

- Environment variables for sensitive configuration
- Input validation using Zod schemas
- Error handling middleware
- Database connection security
- CORS configuration

## 📝 Development Notes

### Technology Stack
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Frontend**: Next.js, React, TypeScript
- **Database**: PostgreSQL
- **Containerization**: Docker, Docker Compose
- **Validation**: Zod

### Code Structure
- Modular microservices architecture
- Shared database with service-specific access patterns
- Type-safe APIs with TypeScript
- Comprehensive error handling
- Health monitoring capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.