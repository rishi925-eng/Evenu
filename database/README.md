# Database Setup Guide

## PostgreSQL Setup

### 1. Install PostgreSQL
Download and install PostgreSQL from: https://www.postgresql.org/download/

### 2. Create Database
```bash
psql -U postgres
CREATE DATABASE evenuo;
\c evenuo
```

### 3. Run Schema
```bash
psql -U postgres -d evenuo -f database/schemas/init.sql
```

### 4. Seed Data (Optional)
```bash
psql -U postgres -d evenuo -f database/schemas/seed.sql
```

## MongoDB Setup (Optional)

### 1. Install MongoDB
Download and install MongoDB from: https://www.mongodb.com/try/download/community

### 2. Start MongoDB
```bash
mongod
```

### 3. Connect
```bash
mongo
use evenuo
```

## Environment Configuration

Update your `.env` file with database credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=evenuo
DB_USER=postgres
DB_PASSWORD=your_password

MONGODB_URI=mongodb://localhost:27017/evenuo
```

## Verify Connection

Run the backend server and check database connection:
```bash
cd backend
npm run dev
```

You should see: ✅ PostgreSQL connected
