# Admin Panel Setup Guide

## Backend Setup

### 1. Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_jwt_key_here
PORT=5000
```

**Important:** Replace `your_mongodb_connection_string` with your actual MongoDB connection string and `your_secret_jwt_key_here` with a secure random string (at least 32 characters).

### 2. Create Your First Admin User

You can create an admin user by making a POST request to `/api/auth/register` with the role set to "admin":

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "yourpassword",
    "role": "admin"
  }'
```

Or use a tool like Postman to make the request.

## Frontend Setup

### 1. Environment Variables (Optional)

If your backend is running on a different URL, create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:5000
```

## Running the Application

### Backend
```bash
cd server
npm run dev
```

### Frontend
```bash
cd client
npm run dev
```

## Accessing the Admin Panel

1. Navigate to `http://localhost:5173/admin/login` (or your frontend URL)
2. Login with your admin credentials
3. You'll be redirected to the admin dashboard at `/admin/dashboard`

## Features

- **Authentication**: Secure login with JWT tokens
- **Role-based Access**: Only users with "admin" role can access admin routes
- **Protected Routes**: Admin routes are protected on both frontend and backend
- **Dashboard**: View statistics and manage users
- **User Management**: View all users, their roles, and creation dates

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires authentication)

### Admin (requires admin role)
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get single user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

## Security Notes

- Passwords are hashed using bcrypt before storing
- JWT tokens expire after 30 days
- Admin routes are protected by middleware that verifies both authentication and admin role
- CORS is enabled - make sure to configure it properly for production

