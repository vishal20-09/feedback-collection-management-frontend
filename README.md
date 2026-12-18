# Feedback Collection Management System – Frontend

A React-based frontend application for the Feedback Collection Management System. It provides separate interfaces for users and administrators to manage feedback through a Spring Boot REST API.

## GitHub Repository

[Feedback Collection Management – Frontend](https://github.com/vishal20-09/feedback-collection-management-frontend)

## Live Frontend

https://feedback-collection-management-fron.vercel.app

## Backend API

**Deployed Backend:**  
https://feedback-collection-management-backend.onrender.com

**API Base URL:**
```text
https://feedback-collection-management-backend.onrender.com/api
```

## Local Development URL

```text
http://localhost:5173
```

## Technologies Used

- React.js
- Vite
- JavaScript
- React Router DOM
- Context API
- Axios
- Lucide React
- CSS
- JWT Authentication

## Features

- User registration and login
- JWT-based authentication
- User and Admin role-based navigation
- Protected frontend routes
- User dashboard
- Submit feedback with ratings
- View submitted feedback
- Edit own feedback within 15 minutes of submission
- Delete own feedback
- Confirmation before deleting feedback
- Success and error notifications
- Automatic feedback summary updates after deletion
- Admin dashboard
- Admin feedback management
- API integration using Axios
- CSRF token handling

## Application Modules

### User Module

- Register a new account
- Login with credentials
- Access the user dashboard
- Submit feedback with a rating
- View previously submitted feedback
- Edit feedback within the permitted 15-minute window
- Delete previously submitted feedback
- View total submissions and average rating

### Admin Module

- Admin login
- Access the admin dashboard
- View all submitted feedback
- View individual feedback details

## Backend API Integration

The frontend communicates with the Spring Boot backend through Axios.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/users/me` | Retrieve current user profile |

### Feedback APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/feedback` | Submit feedback |
| GET | `/api/feedback/my` | Retrieve personal feedback |
| PUT | `/api/feedback/{id}` | Update own feedback within 15 minutes |
| DELETE | `/api/feedback/{id}` | Delete own feedback |

**Delete Feedback behavior:**

- A confirmation popup appears before deletion.
- Users can delete only their own feedback.
- Deletion is available even after the 15-minute editing period.
- A success message appears after successful deletion.
- The feedback list, total submissions and average rating update automatically.

### Admin APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/check` | Check admin access |
| GET | `/api/admin/feedback` | Retrieve all feedback |
| GET | `/api/admin/feedback/{id}` | Retrieve feedback by ID |

### CSRF API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/csrf` | Retrieve CSRF token |

## Project Structure

```text
feedback-collection-management-frontend/
│
├── public/
│
├── src/
│   ├── auth/
│   │   └── AuthContext.jsx
│   │
│   ├── components/
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── MyFeedback.jsx
│   │   └── ...
│   │
│   ├── routes/
│   │
│   ├── services/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## Running the Project Locally

### Prerequisites

- Node.js
- npm
- Git
- Backend application running or deployed

### Step 1: Clone the repository

```bash
git clone https://github.com/vishal20-09/feedback-collection-management-frontend.git
```

### Step 2: Navigate to the project

```bash
cd feedback-collection-management-frontend
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

### Step 5: Open the application

```text
http://localhost:5173
```

## Backend Configuration

The frontend currently communicates with the deployed backend:

```text
https://feedback-collection-management-backend.onrender.com/api
```

The API base URL is configured in the Axios client file:

```text
src/api/client.js
```

If the backend URL changes, update the Axios base URL accordingly.

## Authentication and Security

- JWT tokens are used for authenticated requests.
- Axios sends the JWT using the Authorization header.
- Credentials are included in requests where required.
- CSRF tokens are retrieved from the backend and sent with state-changing requests.
- Protected routes restrict access based on user roles.
- USER and ADMIN interfaces have separate access permissions