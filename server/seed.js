import mongoose from 'mongoose';
import Product from './models/Product.js';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

// Sample products data
const sampleProducts = [
  // Fruits & Vegetables
  {
    name: 'Apple',
    description: 'Fresh red apples, 1 kg pack',
    price: 120,
    originalPrice: 150,
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=400&fit=crop',
    category: 'fruits-vegetables',
    weight: '1',
    unit: 'kg',
    stock: 50,
    isFeatured: true
  },
  {
    name: 'Banana',
    description: 'Fresh yellow bananas, 1 dozen',
    price: 60,
    originalPrice: 80,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop',
    category: 'fruits-vegetables',
    weight: '12',
    unit: 'pcs',
    stock: 100,
    isFeatured: true
  },
  {
    name: 'Tomato',
    description: 'Fresh tomatoes, 1 kg pack',
    price: 40,
    originalPrice: 50,
    image: 'https://images.unsplash.com/photo-1592840503379-965d0db51cf3?w=400&h=400&fit=crop',
    category: 'fruits-vegetables',
    weight: '1',
    unit: 'kg',
    stock: 75
  },
  {
    name: 'Potato',
    description: 'Fresh potatoes, 1 kg pack',
    price: 30,
    originalPrice: 40,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop',
    category: 'fruits-vegetables',
    weight: '1',
    unit: 'kg',
    stock: 120
  },
  
  // Dairy & Bakery
  {
    name: 'Milk',
    description: 'Fresh cow milk, 1 liter',
    price: 65,
    originalPrice: 75,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop',
    category: 'dairy-bakery',
    weight: '1',
    unit: 'ltr',
    stock: 200,
    isFeatured: true
  },
  {
    name: 'Bread',
    description: 'Fresh white bread, 400g pack',
    price: 45,
    originalPrice: 55,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop',
    category: 'dairy-bakery',
    weight: '400',
    unit: 'g',
    stock: 80
  },
  
  // Beverages
  {
    name: 'Cold Coffee',
    description: 'Nescafe cold coffee, 200ml bottle',
    price: 85,
    originalPrice: 100,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop',
    category: 'beverages',
    weight: '200',
    unit: 'ml',
    stock: 150,
    isFeatured: true
  },
  {
    name: 'Mineral Water',
    description: 'Bisleri mineral water, 1 liter',
    price: 20,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    category: 'beverages',
    weight: '1',
    unit: 'ltr',
    stock: 300
  },
  
  // Snacks
  {
    name: 'Lays Chips',
    description: 'Classic salted potato chips, 52g pack',
    price: 20,
    originalPrice: 25,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cee6a6?w=400&h=400&fit=crop',
    category: 'snacks',
    weight: '52',
    unit: 'g',
    stock: 200,
    isFeatured: true
  },
  {
    name: 'Dairy Milk Silk',
    description: 'Cadbury dairy milk silk chocolate, 55g',
    price: 110,
    originalPrice: 130,
    image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=400&h=400&fit=crop',
    category: 'snacks',
    weight: '55',
    unit: 'g',
    stock: 150
  },
  
  // Household
  {
    name: 'Dettol Handwash',
    description: 'Dettol original liquid handwash, 200ml',
    price: 95,
    originalPrice: 110,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop',
    category: 'household',
    weight: '200',
    unit: 'ml',
    stock: 100,
    isFeatured: true
  },
  
  // Personal Care
  {
    name: 'Colgate Toothpaste',
    description: 'Colgate strong teeth toothpaste, 100g',
    price: 85,
    originalPrice: 100,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    category: 'personal-care',
    weight: '100',
    unit: 'g',
    stock: 120
  }
];

// Sample admin user
const adminUser = {
  name: 'Admin User',
  phone: '9999999999',
  email: 'admin@quickkart.com',
  password: 'admin123',
  role: 'admin'
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/quickkart');
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({ phone: { $ne: '9999999999' } }); // Keep admin user if exists
    
    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted');
    
    // Check if admin user exists
    const existingAdmin = await User.findOne({ phone: '9999999999' });
    if (!existingAdmin) {
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminUser.password, salt);
      
      // Create admin user
      await User.create({
        ...adminUser,
        password: hashedPassword
      });
      console.log('Admin user created');
    } else {
      console.log('Admin user already exists');
    }
    
    console.log('Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();