# QuickKart - E-commerce Platform

A full-stack e-commerce platform built with React, Node.js, and MongoDB, inspired by Blinkit/Zepto.

## 🚀 Features

- **Product Management**: Browse products across multiple categories (grocery, fruits, vegetables, dairy, snacks, beauty, electronics, fashion, pharmacy, fitness)
- **Advanced Search**: Powerful search with filters, sorting, and suggestions
- **Shopping Cart**: Persistent cart with quantity management
- **User Authentication**: JWT-based authentication system
- **Order Management**: Complete order lifecycle from placement to delivery
- **Payment Integration**: Razorpay payment gateway integration
- **Admin Dashboard**: Comprehensive admin panel for product and order management
- **Discount System**: Promo codes and promotional banners
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **SEO Optimized**: Proper meta tags and structured data

## 🏗️ Tech Stack

### Frontend
- **React 18** with Hooks
- **Vite** for fast development
- **Tailwind CSS** for styling
- **React Router** for navigation
- **React Query** for data fetching
- **Zustand** for state management
- **Framer Motion** for animations

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Razorpay** for payments
- **Nodemon** for development

## 📁 Project Structure

```
e-commerce/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   └── src/               # Source code
│       ├── components/    # Reusable components
│       ├── pages/         # Page components
│       ├── store/         # State management
│       ├── api/           # API services
│       └── utils/         # Utility functions
├── server/                # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   └── config/           # Configuration files
└── documents/            # Project documentation
```

## 🛠️ Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd e-commerce
```

2. **Install dependencies**
```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

3. **Environment Setup**
Create `.env` files in both `server` and `client` directories:

**Server (.env)**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
FRONTEND_URL=http://localhost:5173
```

**Client (.env)**
```env
VITE_API_URL=http://localhost:5000
```

4. **Database Setup**
```bash
# Run the seed script to populate initial data
cd server
node seed.js
```

### Running the Application

1. **Start the backend server**
```bash
cd server
npm run dev
```

2. **Start the frontend development server**
```bash
cd client
npm run dev
```

3. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## 🎯 Key Components

### Authentication
- User registration and login
- JWT token management
- Protected routes
- Role-based access (user/admin)

### Product Management
- Category-based browsing
- Search and filtering
- Product details view
- Inventory management

### Shopping Experience
- Add to cart functionality
- Cart persistence
- Checkout process
- Order placement

### Admin Features
- Product CRUD operations
- Order management
- User management
- Analytics dashboard

## 🔧 Deployment

### Vercel Deployment

1. **Frontend Deployment**
```bash
cd client
vercel --prod
```

2. **Backend Deployment**
```bash
cd server
vercel --prod
```

### Environment Variables for Production
Set the following environment variables in your deployment platform:

**Backend:**
- `MONGO_URI`
- `JWT_SECRET`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `FRONTEND_URL`

**Frontend:**
- `VITE_API_URL`

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- Mobile phones (320px and up)
- Tablets (768px and up)
- Desktops (1024px and up)

## 🔍 SEO Features

- Dynamic meta tags for each page
- Open Graph and Twitter Card support
- Sitemap.xml generation
- robots.txt configuration
- Semantic HTML structure

## 🛡️ Security Features

- Input validation and sanitization
- JWT authentication
- CORS protection
- Rate limiting (implement as needed)
- Secure password hashing

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Blinkit and Zepto for the quick commerce concept
- Built with modern web technologies and best practices
- Thanks to all the open-source contributors who made this possible

## 📞 Support

For support, email aryan@example.com or open an issue in the repository.