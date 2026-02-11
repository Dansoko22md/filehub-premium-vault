# 🎯 FileHub - Premium File Management System

FileHub is a modern full-stack application for uploading, managing, and previewing files with a premium "Dark & Gold" interface.

## 📸 Previews

![Main Interface](demo.png)
*Figure 1: FileHub Premium Dashboard*

![MinIO Console](MinIO.png)
*Figure 2: MinIO Object Storage Console*

## ✨ Key Features

- **Premium Interface**: Dark design with pale yellow accents, glow effects, and geometric diamond patterns.
- **File Management**: Upload with original filename preservation, secure download, and deletion.
- **Inline Preview**: Direct display of thumbnails for images without opening pop-ups.
- **Premium Modals**: Custom delete confirmation and upload success notifications.
- **Dynamic Stats**: Luxury-styled dashboard showing file count and storage usage.
- **S3 Security**: MinIO presigned URLs valid for 60 seconds for secure downloads.

## 🏗️ Project Structure

- `filehub-backend/`: NestJS API (Node.js framework)
- `filehub-frontend/`: Next.js 14+ Application (Tailwind CSS, Lucide React)
- `docker-compose.yml`: MinIO Configuration (S3 Compatible Object Storage)

## 🚦 Quick Start

### 1. Launch MinIO (Infrastructure)
```bash
docker-compose up -d
```
- **MinIO Console**: [http://localhost:9001](http://localhost:9001)
- **Credentials**: `minioadmin` / `minioadmin`

### 2. Launch Backend
```bash
cd filehub-backend
npm install
npm run start:dev
```
- **API**: [http://localhost:3001](http://localhost:3001)

### 3. Launch Frontend
```bash
cd filehub-frontend
npm install
npm run dev
```
- **App**: [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

- **Frontend**: Next.js, Tailwind CSS, Lucide React, Axios.
- **Backend**: NestJS, MinIO Client SDK.
- **Storage**: MinIO (S3 Compatible).

## 🛡️ Security
All file operations are routed through the NestJS backend, which generates temporary URLs to ensure no unauthorized direct access to storage is possible.

## 👤 Author
Developed with ❤️ by **Moussa Dansoko**
- **GitHub**: [Dansoko22md](https://github.com/Dansoko22md)
