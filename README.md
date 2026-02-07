# Krishnan K - Portfolio

A professional, dynamic portfolio website built with a modern React frontend and a robust PHP/MySQL backend, fully containerized with Docker.

## 🚀 Key Features

### Public Site
- **Dynamic Content**: Profile, Skills, and Projects are fetched from the database.
- **Responsive Design**: Mobile-first, cinematic layout using Tailwind CSS and Framer Motion.
- **Contact Form**: Functional contact form integrated with backend storage.
- **Social Links**: Automatically updated from the Admin Panel.

### Admin Panel
Secure dashboard for complete content management:
- **Profile Management**: Update Bio, Stats, Profile Photo, and Resume.
- **Social Links**: Manage LinkedIn, GitHub, Twitter, and other social URLs.
- **Tech Stack**: Add/Edit/Delete skills and tools with custom icons and colors.
- **Portfolio Projects**: Create and manage detailed project showcases.
- **File Uploads**: Native support for image and PDF uploads (up to 20MB).

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React, Framer Motion.
- **Backend**: vanilla PHP 8.2 (REST API).
- **Database**: MySQL 8.0.
- **Infrastructure**: Docker, Docker Compose, Nginx (Web Server).

## 📦 Quick Start (Docker)

The easiest way to run the project is using Docker.

1.  **Clone the Repository** (if applicable).
2.  **Start the Containers**:
    ```bash
    docker-compose up --build -d
    ```
3.  **Access the Application**:
    - **Public Site**: [http://localhost:8080](http://localhost:8080)
    - **Admin Panel**: [http://localhost:8080/admin/login](http://localhost:8080/admin/login)

4.  **Admin Credentials**:
    - **Username**: `admin`
    - **Password**: `admin123`

5.  **Database Management** (Optional):
    - Access phpMyAdmin at [http://localhost:8081](http://localhost:8081).

## 📂 Project Structure

- `src/`: React frontend source code (Pages, Components).
- `api/`: PHP backend API endpoints and uploads directory.
- `docker/`: Docker configuration files (Nginx, PHP).
- `public/`: Static assets.

## 🔧 Manual Setup (Development)

If you prefer running without Docker:
1.  **Frontend**:
    ```bash
    npm install
    npm run dev
    ```
2.  **Backend**:
    - Serve `api/` folder using a PHP server (e.g., XAMPP or `php -S localhost:8000`).
    - Configure `.env` or `db_connect.php` to point to your local MySQL instance.

## 📝 License

Designed and Developed by [Anantha Kumar G](https://anantha-kumar-g.netlify.app/).
All rights reserved.
