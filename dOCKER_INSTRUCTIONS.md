# Docker Deployment Instructions

This project is fully containerized using Docker. It consists of three services:
1. **Web (Nginx)**: Serves the React frontend and proxies API requests.
2. **PHP**: Handles the backend logic and database connections.
3. **DB (MySQL)**: Stores the portfolio data.

## Prerequisites
- Docker Desktop installed and running.

## How to Run
1. Open a terminal in the project root.
2. Run the build command:
   ```bash
   docker-compose up --build
   ```
3. Access the application at: **http://localhost:8080**

## Database Setup
The database is automatically initialized with the `database.sql` file on the first run.
- **Host**: `db`
- **User**: `root`
- **Password**: `rootpassword` (defined in `.env.docker`)

## Notes
- The React app is built for production in this setup.
- If you make changes to the React code, you need to rebuild the containers (`docker-compose up --build`).
- PHP files in `/api` are mounted as volumes, so backend changes are reflected immediately without a rebuild.
