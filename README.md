

# TeamConnect

A dynamic **real-time workspace management system** featuring admin control, secure user authentication, and instant messaging between users.

---

## Key Features

* **Admin Dashboard & Authentication**: Secure login for administrators and complete control over workspace users.
* **User Registration & Login**: Register using authorized emails and access the workspace securely.
* **Instant Messaging**: Real-time direct messaging between users with online/offline status indicators.
* **Modern UI**: Sleek design with **dark mode** and full **responsiveness** across devices.

---

## Technology Stack

**Frontend**

* React & Vite
* Tailwind CSS
* React Router
* Socket.IO Client
* shadcn/ui components

**Backend**

* Node.js & Express
* Socket.IO
* PostgreSQL with Sequelize ORM
* JWT-based Authentication

---

## Prerequisites

* Node.js v14 or above
* PostgreSQL installed
* npm or yarn

---

## Installation Guide

1. **Clone the project repository:**

```bash
git clone <repository-url>
cd workspace-management-panel
```

2. **Install backend dependencies:**

```bash
cd server
npm install
```

3. **Install frontend dependencies:**

```bash
cd ../client
npm install
```

4. **Set up environment variables**
   Create a `.env` file in the `server` directory:

```
DB_HOST=localhost
DB_USER=your_username
DB_PASS=your_password
DB_NAME=workspace_db
JWT_SECRET=your_jwt_secret
```

5. **Initialize the database:**

```bash
cd ../server
npm run db:setup
```

---

## Running the Application

**Start the backend server:**

```bash
cd server
npm run dev
```

**Start the frontend server:**

```bash
cd client
npm run dev
```

* **Frontend:** [http://localhost:5173](http://localhost:5173)
* **Backend:** [http://localhost:3000](http://localhost:3000)

---

## How to Use

### Admin Operations

1. Visit `/admin-login` to log in as an admin.
2. Add, view, and manage **authorized users** from the dashboard.

**Endpoints:**

* **Admin Registration**

```
POST: /api/admin/register
Body:
{
  "email": "admin@example.com",
  "password": "admin123"
}

Response:
{
  "message": "Admin created successfully"
}
```

* **Admin Login**

```
POST: /api/admin/login
Body:
{
  "email": "admin@example.com",
  "password": "admin123"
}

Response:
{
  "token": "<JWT_TOKEN>"
}
```

* **Add Authorized User**

```
POST: /api/admin/authorized-users
Body:
{
  "email": "Mota@gmail.com",
  "name": "Mota"
}

Response:
{
  "id": "<user-id>",
  "isActive": true,
  "email": "Mota@gmail.com",
  "name": "Mota",
  "createdAt": "...",
  "updatedAt": "..."
}
```

---

### User Operations

1. Register at `/register` using an authorized email.
2. Log in at `/login`.
3. Start **real-time chat** with other users in the workspace.

**Endpoints:**

* **User Registration**

```
POST: /api/users/register
Body:
{
  "email": "Mota@gmail.com",
  "name": "Mota",
  "password": "123456",
  "confirmPassword": "123456"
}
```

* **User Login**

```
POST: /api/users/login
Body:
{
  "email": "Mota@gmail.com",
  "password": "123456"
}

Response:
{
  "token": "<JWT_TOKEN>",
  "user": {
    "id": "<user-id>",
    "email": "Mota@gmail.com",
    "name": "Mota"
  }
}
```

---

## API Reference

**Base URL:** `http://localhost:5000`

| Feature                 | Endpoint                      |
| ----------------------- | ----------------------------- |
| Admin Registration      | `/api/admin/register`         |
| Admin Login             | `/api/admin/login`            |
| Authorized Users (GET)  | `/api/admin/authorized-users` |
| Authorized Users (POST) | `/api/admin/authorized-users` |
| User Registration       | `/api/users/register`         |
| User Login              | `/api/users/login`            |
| Fetch All Users         | `/api/users`                  |
| Fetch Messages          | `/api/messages`               |
| Send Message            | `/api/messages`               |
| Test Root               | `/`                           |

**Frontend Access:** [http://localhost:5173](http://localhost:5173)



<img width="1812" height="792" alt="image" src="https://github.com/user-attachments/assets/346e8bf2-00e7-48f6-93b1-1d61db6688bc" />



