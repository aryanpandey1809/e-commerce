# QuickKart - Quick Commerce Platform

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Git

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd e-commerce
```

2. **Setup Backend**
```bash
cd server
npm install

# Update .env file with your MongoDB connection string
# For local MongoDB: mongodb://localhost:27017/quickkart
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/quickkart

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

3. **Setup Frontend**
```bash
cd ../client
npm install

# Start the frontend development server
npm run dev
```

4. **Access the Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Default Admin Credentials
- Phone: 9999999999
- Password: admin123

### Project Structure
```
quickkart/
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── store/        # Zustand stores
│   │   ├── api/          # API services
│   │   └── utils/        # Utility functions
│   └── ...
├── server/           # Node.js backend
│   ├── controllers/      # Route controllers
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   └── ...
└── README.md
```

### Available Scripts

**Backend (server/)**
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run seed` - Seed database with sample data

**Frontend (client/)**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Features Implemented
- ✅ User authentication (JWT)
- ✅ Product listing and browsing
- ✅ Shopping cart (Zustand)
- ✅ Order placement
- ✅ Admin dashboard
- ✅ Responsive design
- ✅ Category filtering
- ✅ Search functionality

### Tech Stack
**Frontend**: React, Vite, Tailwind CSS, Zustand, TanStack Query
**Backend**: Node.js, Express, MongoDB, Mongoose, JWT
**Deployment**: (Ready for Vercel/Render/MongoDB Atlas)

### Next Steps
1. Configure MongoDB Atlas for production
2. Add payment integration (Razorpay/Stripe)
3. Implement OTP verification
4. Add real-time order tracking
5. Deploy to production