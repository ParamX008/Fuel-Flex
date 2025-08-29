# Fuel & Flex - MERN Setup Instructions

## 🚀 Quick Start Guide

### Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Install locally](https://docs.mongodb.com/manual/installation/) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js) or **yarn**

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone https://github.com/ParamX008/Fuel-Flex.git
cd Fuel-Flex

# Install all dependencies (root, backend, and frontend)
npm run install-deps
```

### 2. Setup Environment Variables

#### Backend Environment (.env)
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fuel-flex
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
NODE_ENV=development

# Optional: Email configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

#### Frontend Environment (.env)
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

### 3. Setup Database

#### Option A: Local MongoDB
1. Start MongoDB service on your machine
2. The application will create the database automatically

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `backend/.env`

### 4. Seed Sample Data

```bash
# Seed the database with sample products
npm run seed
```

This will populate your database with:
- 15+ sample products (supplements, apparel, accessories)
- Product categories
- Sample product features and pricing

### 5. Run the Application

#### Option A: Run Both Frontend and Backend Simultaneously
```bash
# From the root directory
npm run dev
```

This will start:
- Backend API server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

#### Option B: Run Separately
```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend (in a new terminal)
npm run client
```

### 6. Access the Application

- **Frontend**: Open [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
- **API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

## 🔧 Development Workflow

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start    # Starts with hot reload
```

### Database Management
```bash
# Reseed database (clears existing data)
cd backend
npm run seed

# Access MongoDB shell (if local)
mongo fuel-flex
```

## 🧪 Testing

### API Testing
You can test the API endpoints using:

#### Authentication
```bash
# Register a new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Products
```bash
# Get all products
curl http://localhost:5000/api/products

# Get products by category
curl http://localhost:5000/api/products/category/supplements
```

## 🚀 Production Deployment

### Backend (Node.js)
1. Set production environment variables
2. Use a process manager like PM2
3. Set up reverse proxy with Nginx
4. Use MongoDB Atlas for database

### Frontend (React)
1. Build the production version:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `build` folder to your hosting platform
3. Configure environment variables for production

### Deployment Platforms
- **Backend**: Heroku, Railway, DigitalOcean, AWS
- **Frontend**: Vercel, Netlify, Firebase Hosting
- **Database**: MongoDB Atlas

## 🔐 Security Checklist

- [ ] Change default JWT secret
- [ ] Use strong passwords for database
- [ ] Enable HTTPS in production
- [ ] Set secure CORS origins
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Set up proper firewall rules

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🆘 Troubleshooting

### Common Issues

#### MongoDB Connection Failed
```bash
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running locally or check your MongoDB Atlas connection string.

#### Port Already in Use
```bash
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Kill the process using the port or change the PORT in `.env`.

#### Module Not Found Errors
```bash
Error: Cannot find module 'xyz'
```
**Solution**: Delete `node_modules` and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

#### CORS Errors
```bash
Access to fetch blocked by CORS policy
```
**Solution**: Check that `REACT_APP_API_URL` in frontend `.env` matches your backend URL.

### Getting Help

1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running and accessible
4. Check network connectivity between frontend and backend

## 📊 Performance Tips

1. **Production Build**: Always use `npm run build` for production
2. **Database Indexing**: MongoDB will create indexes automatically
3. **Caching**: React Query handles API response caching
4. **Image Optimization**: Use WebP format for better performance

## 🎯 Next Steps

After successful setup, you can:

1. **Customize Products**: Modify the seed script in `backend/scripts/seedProducts.js`
2. **Add Features**: Extend the API with new endpoints
3. **Styling**: Customize the theme in styled-components
4. **Payment Integration**: Add Stripe or PayPal integration
5. **Admin Panel**: Create admin features for product management

Happy coding! 🚀