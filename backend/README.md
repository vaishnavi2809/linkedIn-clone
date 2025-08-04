# LinkedIn Clone Backend

A comprehensive backend API for a LinkedIn clone built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Register, login, and JWT-based authentication
- **User Profiles**: Complete profile management with experience, education, and skills
- **Posts & Feed**: Create, read, like, and comment on posts
- **Connections**: Send, accept, reject, and manage professional connections
- **Search**: Search for users by name, headline, or skills
- **Real-time Updates**: RESTful API ready for real-time features

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/linkedin-clone
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

3. Make sure MongoDB is running on your system

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Users
- `GET /api/users` - Get all users (with search)
- `GET /api/users/:id` - Get user profile by ID
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/profile-picture` - Update profile picture
- `GET /api/users/:id/connections` - Get user connections

### Posts
- `POST /api/posts` - Create a new post
- `GET /api/posts` - Get feed posts
- `GET /api/posts/:id` - Get post by ID
- `PUT /api/posts/:id/like` - Like/unlike a post
- `POST /api/posts/:id/comments` - Add comment to post
- `DELETE /api/posts/:id` - Delete post

### Connections
- `POST /api/connections/send/:userId` - Send connection request
- `POST /api/connections/accept/:userId` - Accept connection request
- `POST /api/connections/reject/:userId` - Reject connection request
- `DELETE /api/connections/:userId` - Remove connection
- `GET /api/connections/pending` - Get pending requests
- `GET /api/connections/suggestions` - Get connection suggestions

## Database Models

### User
- Basic info (name, email, password)
- Profile details (headline, location, industry, about)
- Experience and education arrays
- Skills array
- Connections and pending connections
- Profile and cover photos

### Post
- Content and media
- Author reference
- Likes, comments, and shares
- Tags and visibility settings
- Timestamps

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation with express-validator
- CORS enabled
- Helmet for security headers
- Morgan for request logging 