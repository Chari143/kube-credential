# Kube Credential Management System

A comprehensive credential management system built with microservices architecture, featuring credential issuance and verification capabilities.

## 🏗️ Architecture

The system consists of three main components:

- **Frontend**: React application with TypeScript and Tailwind CSS
- **Credential Issuance Service**: Node.js/Express microservice for issuing credentials
- **Credential Verification Service**: Node.js/Express microservice for verifying credentials
- **Database**: MongoDB for data persistence

## 🚀 Features

### Credential Issuance
- Issue new credentials with metadata
- Support for various credential types (Certificate, License, Badge, etc.)
- Automatic expiration date handling
- Worker-based processing

### Credential Verification
- Verify credential validity
- Check expiration status
- Comprehensive verification logging
- Detailed verification reports

### Frontend Interface
- Modern React-based UI
- Responsive design with Tailwind CSS
- Real-time form validation
- Error handling and user feedback

## 🛠️ Technology Stack

### Backend Services
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Prisma ORM
- **Validation**: Joi
- **Security**: Helmet, CORS
- **Development**: ts-node-dev for hot reloading

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios

### DevOps
- **Containerization**: Docker & Docker Compose
- **Web Server**: Nginx (for frontend)
- **Environment**: Environment-based configuration

## 📋 Prerequisites

- Node.js 18 or higher
- MongoDB (local or cloud instance)
- Docker and Docker Compose (for containerized deployment)
- npm or yarn package manager

## 🚀 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kube-credential
   ```

2. **Set up environment variables**
   
   For Credential Issuance Service:
   ```bash
   cd services/credential-issuance
   cp .env.example .env
   # Edit .env with your MongoDB connection string
   ```
   
   For Credential Verification Service:
   ```bash
   cd services/credential-verification
   cp .env.example .env
   # Edit .env with your MongoDB connection string
   ```
   
   For Frontend:
   ```bash
   cd frontend
   cp .env.example .env
   # Edit .env with your API URLs
   ```

3. **Install dependencies and start services**
   
   **Credential Issuance Service:**
   ```bash
   cd services/credential-issuance
   npm install
   npx prisma generate
   npm run dev
   ```
   
   **Credential Verification Service:**
   ```bash
   cd services/credential-verification
   npm install
   npx prisma generate
   npm run dev
   ```
   
   **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Issuance API: http://localhost:3001
   - Verification API: http://localhost:3004

### Docker Deployment

1. **Build and start all services**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:8080
   - Issuance API: http://localhost:3001
   - Verification API: http://localhost:3004
   - MongoDB: localhost:27017

## 📁 Project Structure

```
kube-credential/
├── frontend/                    # React frontend application
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API service functions
│   │   ├── types/             # TypeScript type definitions
│   │   └── utils/             # Utility functions
│   ├── Dockerfile
│   └── nginx.conf
├── services/
│   ├── credential-issuance/    # Credential issuance microservice
│   │   ├── src/
│   │   │   ├── controllers/   # Request handlers
│   │   │   ├── services/      # Business logic
│   │   │   ├── routes/        # API routes
│   │   │   ├── middleware/    # Custom middleware
│   │   │   ├── types/         # TypeScript types
│   │   │   ├── validation/    # Input validation schemas
│   │   │   └── config/        # Configuration files
│   │   ├── prisma/           # Database schema
│   │   └── Dockerfile
│   └── credential-verification/ # Credential verification microservice
│       ├── src/              # Similar structure to issuance service
│       ├── prisma/
│       └── Dockerfile
├── docker-compose.yml          # Docker orchestration
└── README.md
```

## 🔧 API Documentation

### Credential Issuance Service (Port 3001)

#### POST /credentials
Issue a new credential
```json
{
  "holderName": "John Doe",
  "holderEmail": "john@example.com",
  "issuerName": "Example University",
  "credentialType": "Certificate",
  "metadata": {
    "course": "Computer Science",
    "grade": "A+"
  }
}
```

#### GET /credentials
Get all credentials

#### GET /credentials/:id
Get a specific credential

#### GET /health
Health check endpoint

### Credential Verification Service (Port 3004)

#### POST /verify
Verify a credential
```json
{
  "credentialId": "credential-uuid",
  "holderEmail": "john@example.com",
  "credentialType": "Certificate"
}
```

#### GET /verification-logs
Get verification history

#### GET /health
Health check endpoint

## 🔒 Security Features

- **CORS Protection**: Configured for cross-origin requests
- **Helmet**: Security headers for Express applications
- **Input Validation**: Joi schemas for request validation
- **Error Handling**: Comprehensive error handling middleware
- **Environment Variables**: Sensitive data stored in environment variables

## 🧪 Testing

### Running Tests
```bash
# Backend services
cd services/credential-issuance
npm test

cd services/credential-verification
npm test

# Frontend
cd frontend
npm test
```

### Manual Testing
1. Start all services
2. Navigate to the frontend application
3. Test credential issuance flow
4. Test credential verification flow
5. Verify data persistence in MongoDB

## 🚀 Deployment

### Production Deployment with Docker

1. **Update environment variables for production**
2. **Build and deploy**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build -d
   ```

### Kubernetes Deployment
Kubernetes manifests can be created for scalable deployment in cloud environments.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🔄 Version History

- **v1.0.0**: Initial release with basic credential issuance and verification
- Features: Microservices architecture, React frontend, MongoDB integration