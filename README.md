🍬 Sweet Shop Management System

This project is a full-stack web application designed to manage a sweet shop’s inventory and sales workflow. It demonstrates backend API development, secure authentication, database integration, and a modern frontend interface.

The system allows regular users to browse and purchase sweets, while administrators can manage inventory items.

🚀 Key Highlights

User signup and login functionality

Secure authentication using JWT stored in httpOnly cookies

Role-based access control (Admin vs User)

Admin functionality to add sweets to inventory

Users can view available sweets and make purchases

Automatic stock quantity updates after purchases

Passwords securely stored using hashing

Persistent data storage with PostgreSQL

🛠 Technology Stack

Backend

Node.js

Express.js

JWT Authentication

bcrypt for password hashing

Frontend

React (Vite)

Fetch API for backend communication

Database

PostgreSQL

Dev & Tools

Docker (PostgreSQL container)

pgAdmin

Postman

🧑‍💻 Running the Project Locally
1️⃣ Start the Database (Docker)
docker compose up -d

2️⃣ Run the Backend Server
cd backend
npm install
npm run init-db
npm run dev


The backend service will be available at:
http://localhost:4000

3️⃣ Run the Frontend Application
cd frontend
npm install
npm run dev


The frontend will be accessible at:
http://localhost:5173

🔌 Important API Endpoints
Authentication

POST /api/auth/register – Create a new user account

POST /api/auth/login – Login and receive authentication cookie

POST /api/auth/logout – Logout user

Sweets & Inventory

GET /api/sweets – Fetch all available sweets

POST /api/sweets – Add a new sweet (Admin only)

POST /api/sweets/:id/purchase – Purchase a sweet

🤖 My AI Usage

AI tools were used selectively during development for:

Designing API structures and flow

Understanding edge cases in authentication and authorization

Reviewing implementation ideas and debugging approaches

All code was written, reviewed, and finalized manually. AI assistance was used as a productivity aid, and I maintain full ownership and understanding of the complete implementation.