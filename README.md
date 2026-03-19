# Smart Parking System - Node.js Backend

This project has been upgraded to use a modern Node.js backend with Express, MongoDB, and Socket.io for real-time live availability.

## Prerequisites
1. **Node.js**: Ensure Node.js is installed on your machine.
2. **MongoDB**: You need a running MongoDB instance. You can install it locally or use MongoDB Atlas.

## Setup Instructions

### 1. Database Configuration
Open the `.env` file and make sure the `MONGO_URI` points to your active MongoDB server. By default, it points to `mongodb://127.0.0.1:27017/smart_parking`.

### 2. Install Dependencies
Open a command prompt or terminal in this folder and run:
```bash
npm install
```

### 3. Start the Server
Run the following command to start the backend Node.js server:
```bash
node server.js
```
You should see:
- `Server running on port 5000`
- `MongoDB Connected...`

*Note: The first time you run the server, it will automatically create a default Admin profile in the database with Username: `admin` and Password: `adminpassword`.*

### 4. Open the Frontend
Since both the backend API and frontend API URLs in `index.html` hardcode the port to `5000`, open `index.html` directly in your browser.

## Features Included
1. **Real-time Updates**: Using `Socket.io`, any booking or release on one device will instantly reflect on the `index.html` UI for everyone currently viewing it.
2. **REST API**: Built with proper HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`).
3. **Authentication**: JWT token-based authentication handles Admin secure endpoints.
4. **Validation**: Prevents duplicate bookings for slots that are currently occupied.

## Default Admin Credentials
- **Username**: admin
- **Password**: adminpassword
