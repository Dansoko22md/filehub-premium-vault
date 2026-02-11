# 🚀 FileHub - Backend

NestJS REST API for file management with MinIO object storage.

## 🛠️ Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure the environment:
   Copy the `.env` file and ensure the MinIO connection information is correct.
   ```env
   MINIO_ENDPOINT=127.0.0.1
   MINIO_PORT=9000
   MINIO_ACCESS_KEY=minioadmin
   MINIO_SECRET_KEY=minioadmin
   MINIO_BUCKET_NAME=filehub
   MINIO_USE_SSL=false
   PORT=3001
   ```

## 🚀 Getting Started

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## 📂 API Endpoints

- `POST /files/upload`: Upload a file (via `file` field)
- `GET /files`: List all stored files
- `GET /files/*name`: Generate a signed download link (valid for 1 min)
- `DELETE /files/*name`: Delete a file

## 🏗️ Architecture

- **NestJS**: Backend framework
- **MinIO**: Object storage (S3 compatible)
- **Multer**: File upload management
