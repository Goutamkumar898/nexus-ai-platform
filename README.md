# 🚀 NEXUS AI Platform

A modern **AI-powered enterprise platform** built using **Java Spring Boot Microservices + React**.  
NEXUS brings together multiple intelligent modules into one system to solve real-world problems in healthcare, e-commerce, security, learning, analytics, and more.

This project demonstrates **full-stack development, microservices architecture, AI-based features, Docker deployment, Kafka messaging, Redis caching, JWT authentication, and modern frontend development**.

---

## 📌 Project Overview

NEXUS AI Platform is designed as a **multi-module intelligent ecosystem**, where each service works independently but communicates seamlessly.

The platform includes:

- 🏥 Medical Diagnosis Assistant
- 📄 Smart Document Intelligence
- 🛒 AI-Powered E-Commerce
- 🎤 Interview Preparation Coach
- 📊 Business Intelligence Dashboard
- 🔐 Security Monitoring System
- 🎓 Smart Learning Management System

---

## 🏗️ System Architecture

```text
nexus-ai-platform/
│── nexus-auth-service/         → Authentication & JWT Security
│── nexus-medical-service/      → Medical Prediction & Diagnosis
│── nexus-document-service/     → OCR & Document Analysis
│── nexus-ecommerce-service/    → Product Recommendations
│── nexus-interview-service/    → Interview Performance Analysis
│── nexus-bi-service/           → Business Analytics & Forecasting
│── nexus-security-service/     → Threat Detection System
│── nexus-lms-service/          → Smart Learning Platform
│── nexus-frontend/             → React Dashboard UI
│── database/schema.sql         → Database Schema
│── docker-compose.yml          → Container Orchestration
```

---

## ⚙️ Tech Stack

### Backend
- Java 17 / Java 25
- Spring Boot 3
- Spring Security
- Spring Data JPA
- JWT Authentication
- REST APIs
- Hibernate
- Maven

### Frontend
- React.js
- TypeScript
- Tailwind CSS
- Recharts
- React Router

### Database & Messaging
- MySQL 8
- Redis
- Apache Kafka

### DevOps & Deployment
- Docker
- Docker Compose
- Nginx

---

## ✨ Key Features

### 🏥 Medical Module
- Disease prediction using symptoms
- Risk analysis system
- Smart diagnosis suggestions

### 📄 Document Intelligence
- Document classification
- Fraud detection
- Named entity extraction

### 🛒 E-Commerce AI
- Product recommendations
- Dynamic pricing
- Customer churn prediction

### 🎤 Interview Coach
- Interview answer analysis
- Communication feedback
- Performance tracking

### 📊 Business Intelligence
- Analytics dashboard
- Forecasting system
- Query-based reporting

### 🔐 Security Monitoring
- Threat detection
- Suspicious activity monitoring
- Security event analysis

### 🎓 LMS Module
- Adaptive quiz generation
- Learning recommendations
- Student progress tracking

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the Project

```bash
git clone <your-github-repo-url>
cd nexus-ai-platform
```

---

### 2️⃣ Run with Docker (Recommended)

Make sure Docker Desktop is installed and running.

```bash
docker compose up --build
```

After successful startup:

```text
Frontend → http://localhost:3000
```

---

### 3️⃣ Manual Setup

#### Start Backend Services

Run each microservice separately:

```bash
cd nexus-auth-service
mvn spring-boot:run
```

Repeat for all services.

#### Start Frontend

```bash
cd nexus-frontend
npm install
npm run dev
```

---

## 🔗 Service Ports

| Service | Port |
|----------|------|
| Auth Service | 8081 |
| Medical Service | 8082 |
| Document Service | 8083 |
| Ecommerce Service | 8084 |
| Interview Service | 8085 |
| BI Service | 8086 |
| Security Service | 8087 |
| LMS Service | 8088 |
| Frontend | 3000 |

---

## 🗄️ Database Structure

The platform uses separate databases for better scalability and service isolation.

- `nexus_auth`
- `nexus_medical`
- `nexus_document`
- `nexus_ecommerce`
- `nexus_interview`
- `nexus_bi`
- `nexus_security`
- `nexus_lms`

---

## 🔐 Authentication

The system uses:

- JWT Authentication
- Spring Security
- Role-Based Authorization
- BCrypt Password Encryption

---

## 📦 Environment Variables

Example configuration:

```env
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/nexus_auth
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=your_password

JWT_SECRET=your_secret_key
JWT_EXPIRATION=86400000
```

---

## 🐳 Docker Commands

### Build Containers

```bash
docker compose build
```

### Run Containers

```bash
docker compose up
```

### Run in Background

```bash
docker compose up -d
```

### Stop Containers

```bash
docker compose down
```

---

## 📷 Screenshots

Add your project screenshots here.

Example:

- Dashboard
- Medical Module
- Analytics Page
- LMS Module

---

## 👨‍💻 Author

**Goutam Kumar**

B.Tech Information Technology Graduate  
Java Full Stack Developer | Flutter Developer
Live app-https://cozy-starburst-c3b49d.netlify.app
GitHub: https://github.com/Goutamkumar898

---

## ⭐ Support

If you like this project, consider giving it a **star ⭐ on GitHub**.# nexus-ai-platform
