# LinkedIn Clone

A full-stack LinkedIn clone built with modern web technologies, featuring professional networking, posts, connections, and more.

## 🚀 Features

### Core Features
- **User Authentication**: Secure registration and login with JWT
- **Professional Profiles**: Complete user profiles with experience, education, and skills
- **News Feed**: Create, view, like, and comment on professional posts
- **Network Management**: Send, accept, and manage professional connections
- **User Search**: Search for professionals by name, headline, or skills
- **Responsive Design**: Modern UI that works on all devices

### Technical Features
- **Real-time Updates**: Redux state management for seamless UX
- **Secure API**: RESTful API with authentication and validation
- **Database**: MongoDB with Mongoose ODM
- **Modern Stack**: React 19, Node.js, Express, Tailwind CSS

## 🛠 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React 19** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Hot Toast** - Notifications


## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/linkedin-clone
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

4. Start the development server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`.

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Users
- `GET /api/users` - Get all users (with search)
- `GET /api/users/:id` - Get user profile by ID
- `PUT /api/users/profile` - Update user profile

### Posts
- `POST /api/posts` - Create a new post
- `GET /api/posts` - Get feed posts
- `PUT /api/posts/:id/like` - Like/unlike a post
- `POST /api/posts/:id/comments` - Add comment to post

### Connections
- `POST /api/connections/send/:userId` - Send connection request
- `POST /api/connections/accept/:userId` - Accept connection request
- `GET /api/connections/pending` - Get pending requests

## 🎨 UI Components

### Authentication
- Login and registration forms
- Form validation and error handling
- Responsive design

### Feed
- Post creation with rich text
- Like and comment functionality
- Infinite scroll for posts

### Profile
- Professional profile display
- Experience and education sections
- Skills and endorsements

### Network
- Connection management
- User search and discovery
- Connection suggestions

## 🔧 Development

### Backend Development
- Follow RESTful API conventions
- Use proper error handling
- Implement input validation
- Add comprehensive logging

### Frontend Development
- Use functional components with hooks
- Follow Redux best practices
- Maintain responsive design
- Implement proper error boundaries

### Database Design
- User profiles with rich data
- Post and comment relationships
- Connection management
- Scalable schema design

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Vercel, or AWS
4. Set up CORS for frontend domain

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to Netlify, Vercel, or AWS S3
3. Configure environment variables
4. Set up custom domain if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is for educational purposes. Feel free to use it as a learning resource or starting point for your own projects.

## 🙏 Acknowledgments

- LinkedIn for inspiration
- The React and Node.js communities
- All the open-source libraries used in this project

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.

---

**Happy coding! 🎉** 