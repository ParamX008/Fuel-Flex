# Fuel & Flex - MERN E-commerce Application

A complete e-commerce website for gym supplements and apparel built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 🚀 Features

### Frontend (React + TypeScript)
- **Modern UI/UX**: Glassmorphism design with smooth animations
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Authentication**: User registration, login, and profile management
- **Product Catalog**: Browse products with search, filtering, and sorting
- **Shopping Cart**: Add/remove items with local storage persistence
- **Checkout System**: Multi-step checkout with address and payment forms
- **Order Management**: Order history and tracking
- **Real-time Notifications**: Toast notifications for user feedback

### Backend (Node.js + Express)
- **RESTful API**: Well-structured API endpoints with proper HTTP methods
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Database**: MongoDB with Mongoose ODM for data modeling
- **Security**: Helmet, CORS, rate limiting, and input validation
- **Error Handling**: Comprehensive error handling and logging
- **Data Validation**: Server-side validation with express-validator

### Database (MongoDB)
- **User Management**: User profiles, authentication, and addresses
- **Product Catalog**: Products with categories, pricing, and inventory
- **Order System**: Complete order management with order items
- **Flexible Schema**: JSON-based documents for scalable data structure

## 📁 Project Structure

```
fuel-flex/
├── backend/                 # Express.js backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Authentication & error handling
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── scripts/           # Database seed scripts
│   └── server.js          # Entry point
├── frontend/              # React frontend
│   ├── public/           # Static assets
│   └── src/
│       ├── components/   # Reusable components
│       ├── context/      # React context providers
│       ├── hooks/        # Custom React hooks
│       ├── pages/        # Page components
│       ├── services/     # API service layer
│       ├── types/        # TypeScript type definitions
│       └── utils/        # Utility functions
└── Images/               # Original image assets
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/fuel-flex
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

5. **Seed the database with sample products:**
   ```bash
   npm run seed
   ```

6. **Start the development server:**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables:**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_ENV=development
   ```

5. **Start the development server:**
   ```bash
   npm start
   ```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/updatedetails` - Update user details
- `PUT /api/auth/updatepassword` - Update password

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/categories` - Get all categories
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/track/:orderNumber` - Track order (Guest)
- `PUT /api/orders/:id/cancel` - Cancel order
- `GET /api/orders/admin/all` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)

## 🔧 Development Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Ensure MongoDB is accessible
3. Run `npm start` to start the production server

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `build` folder to your hosting platform
3. Configure environment variables for production API URL

## 🔐 Security Features

- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation with express-validator
- **Rate Limiting**: Prevent brute force attacks
- **CORS Configuration**: Controlled cross-origin requests
- **Helmet**: Security headers protection
- **Environment Variables**: Sensitive data protection

## 📱 Features Comparison

| Feature | Original HTML/CSS/JS | New MERN Stack |
|---------|---------------------|----------------|
| Frontend | Static HTML/CSS/JS | React with TypeScript |
| Backend | Supabase | Express.js + Node.js |
| Database | PostgreSQL (Supabase) | MongoDB |
| Authentication | Supabase Auth | JWT + bcrypt |
| State Management | Local variables | React Context + Hooks |
| Styling | CSS files | Styled Components |
| API Calls | Fetch API | Axios + React Query |
| Form Handling | Vanilla JS | React Hook Form |
| Type Safety | None | Full TypeScript support |

## 🎨 Design System

- **Colors**: Glassmorphism with blue gradient theme
- **Typography**: Inter font family
- **Components**: Reusable styled components
- **Animations**: Smooth CSS transitions and animations
- **Layout**: Responsive grid and flexbox layouts
- **Icons**: Font Awesome icon library

## 🧪 Testing

The application includes:
- Form validation testing
- API endpoint testing
- Component unit testing
- Integration testing setup

## 📈 Performance Optimizations

- **React Query**: Efficient data fetching and caching
- **Code Splitting**: Lazy loading for better performance
- **Image Optimization**: WebP format support
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: Browser and API response caching

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Commit your changes: `git commit -am 'Add new feature'`
5. Push to the branch: `git push origin feature/new-feature`
6. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Original design inspiration from the HTML/CSS/JS version
- React and Node.js communities for excellent documentation
- MongoDB for flexible database solutions
- Font Awesome for beautiful icons

---

**Note**: This MERN stack version maintains the exact same UI/UX as the original HTML/CSS/JS version while providing better scalability, maintainability, and developer experience.