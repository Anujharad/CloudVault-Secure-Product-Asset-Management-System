# CloudVault – Secure Product Asset Management System

CloudVault is a modern full-stack cloud application designed for secure product asset management. It enables users to upload, manage, and retrieve product images using Amazon S3 while ensuring that AWS credentials are never exposed to the client. The application uses pre-signed URLs to securely upload files directly from the frontend to a private Amazon S3 bucket and delivers images efficiently through Amazon CloudFront CDN.

Built with **Next.js**, **Node.js**, **Express.js**, **MongoDB**, and **AWS**, CloudVault follows a scalable architecture by separating the frontend, backend, and cloud storage layers. Product information is stored in MongoDB, while the backend provides RESTful APIs for managing products. The frontend communicates with the backend using the native **Fetch API**, ensuring a lightweight and efficient implementation without additional HTTP libraries.

## ✨ Features

* Secure direct image uploads using Amazon S3 Pre-signed URLs
* Private Amazon S3 bucket for protected file storage
* Fast and secure image delivery through Amazon CloudFront CDN
* Complete product management with Create, Read, Update, and Delete (CRUD) operations
* RESTful APIs for product management
* Responsive user interface built with Next.js and Tailwind CSS
* Direct browser-to-S3 uploads without exposing AWS credentials
* Optimized image loading using Next.js Image component
* Scalable cloud architecture suitable for production environments

## 🛠 Tech Stack

### Frontend

* Next.js
* React.js
* Tailwind CSS
* Fetch API

### Backend

* Node.js
* Express.js
* REST API

### Database

* MongoDB

### Cloud Services

* Amazon S3
* Amazon CloudFront
* AWS IAM
* Amazon S3 Pre-signed URLs

## 🏗 Architecture

```
Next.js Frontend
        │
        ▼
Node.js + Express API
        │
        ▼
Generate Amazon S3 Pre-signed URL
        │
        ▼
Upload Image Directly to Private Amazon S3
        │
        ├──────────────► MongoDB (Product Details)
        │
        ▼
Amazon CloudFront CDN
        │
        ▼
Optimized Image Delivery
```

## 🚀 Key Highlights

* Built a secure product asset management platform using **Next.js, Node.js, Express.js, MongoDB, and AWS**.
* Implemented direct browser uploads to **Amazon S3** using **pre-signed URLs**, eliminating the need to route files through the backend.
* Configured **private Amazon S3 buckets** and **CloudFront CDN** for secure, scalable, and high-performance image delivery.
* Developed RESTful APIs for efficient product management and database operations.
* Leveraged the **Fetch API** for seamless communication between the frontend and backend.
* Designed a scalable cloud architecture following modern full-stack and AWS best practices.

CloudVault demonstrates practical implementation of secure cloud storage, serverless file upload workflows, and full-stack web development, making it suitable for e-commerce, inventory management, and digital asset management applications.

