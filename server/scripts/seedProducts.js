import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Product data using allowed categories
const productsData = [
  // Fruits & Vegetables
  {
    name: "Fresh Organic Apples",
    description: "Crisp and juicy organic apples, perfect for snacking",
    price: 120,
    originalPrice: 150,
    category: "fruits-vegetables",
    subcategory: "fruits",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400",
    stock: 100,
    rating: { average: 4.5, count: 120 },
    tags: ["organic", "fresh", "healthy"],
  },
  {
    name: "Bananas (1 dozen)",
    description: "Fresh yellow bananas, rich in potassium",
    price: 60,
    originalPrice: 80,
    category: "fruits-vegetables",
    subcategory: "fruits",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400",
    stock: 150,
    rating: { average: 4.7, count: 95 },
    tags: ["fruit", "snacks", "fresh"]
  },
  {
    name: "Organic Spinach (250g)",
    description: "Fresh organic spinach leaves, packed with nutrients",
    price: 45,
    originalPrice: 60,
    category: "fruits-vegetables",
    subcategory: "vegetables",
    image: "https://images.unsplash.com/photo-1596672783325-e7bf1da17e02?w=400",
    stock: 80,
    rating: { average: 4.4, count: 85 },
    tags: ["organic", "leafy", "healthy"]
  },
  {
    name: "Tomatoes (500g)",
    description: "Fresh red tomatoes, perfect for cooking",
    price: 35,
    originalPrice: 45,
    category: "fruits-vegetables",
    subcategory: "vegetables",
    image: "https://images.unsplash.com/photo-1589365278144-c9e7efbecfef?w=400",
    stock: 120,
    rating: { average: 4.3, count: 75 },
    tags: ["vegetable", "cooking", "fresh"]
  },

  // Dairy & Bakery
  {
    name: "Paneer (500g)",
    description: "Fresh homemade paneer, perfect for cooking",
    price: 180,
    originalPrice: 200,
    category: "dairy-bakery",
    subcategory: "dairy",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400",
    stock: 80,
    rating: { average: 4.8, count: 200 },
    tags: ["dairy", "protein", "fresh"],
  },
  {
    name: "Amul Butter (500g)",
    description: "Pure cow's milk butter, rich and creamy",
    price: 250,
    originalPrice: 280,
    category: "dairy-bakery",
    subcategory: "dairy",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400",
    stock: 120,
    rating: { average: 4.6, count: 180 },
    tags: ["dairy", "butter", "cooking"]
  },
  {
    name: "Bread (400g)",
    description: "Fresh white bread, soft and fluffy",
    price: 40,
    originalPrice: 50,
    category: "dairy-bakery",
    subcategory: "bakery",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
    stock: 100,
    rating: { average: 4.2, count: 90 },
    tags: ["bread", "bakery", "breakfast"]
  },
  {
    name: "Cupcakes (Pack of 6)",
    description: "Delicious cupcakes with colorful frosting",
    price: 180,
    originalPrice: 220,
    category: "dairy-bakery",
    subcategory: "bakery",
    image: "https://images.unsplash.com/photo-1558315952-a7c25237d985?w=400",
    stock: 50,
    rating: { average: 4.7, count: 65 },
    tags: ["cupcake", "dessert", "sweet"]
  },

  // Snacks
  {
    name: "Lays Classic Chips",
    description: "Crunchy potato chips with perfect seasoning",
    price: 20,
    originalPrice: 25,
    category: "snacks",
    subcategory: "chips",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cee6a6?w=400",
    stock: 200,
    rating: { average: 4.3, count: 300 },
    tags: ["snacks", "chips", "crunchy"],
  },
  {
    name: "Cadbury Dairy Milk Silk",
    description: "Smooth and creamy chocolate bar",
    price: 85,
    originalPrice: 100,
    category: "snacks",
    subcategory: "chocolates",
    image: "https://images.unsplash.com/photo-1587132131892-0f1e408b42d1?w=400",
    stock: 150,
    rating: { average: 4.9, count: 250 },
    tags: ["chocolate", "snacks", "sweet"]
  },
  {
    name: "Biscuits (Pack of 10)",
    description: "Crunchy biscuits perfect for tea time",
    price: 30,
    originalPrice: 35,
    category: "snacks",
    subcategory: "biscuits",
    image: "https://images.unsplash.com/photo-1603569283847-aa795f0eafc3?w=400",
    stock: 180,
    rating: { average: 4.1, count: 120 },
    tags: ["biscuit", "tea-time", "snack"]
  },
  {
    name: "Mixed Nuts (250g)",
    description: "Healthy mix of almonds, cashews, and walnuts",
    price: 350,
    originalPrice: 400,
    category: "snacks",
    subcategory: "dry-fruits",
    image: "https://images.unsplash.com/photo-1587132131892-0f1e408b42d1?w=400",
    stock: 90,
    rating: { average: 4.6, count: 110 },
    tags: ["nuts", "healthy", "protein"]
  },

  // Beverages
  {
    name: "Coca Cola (600ml)",
    description: "Refreshing carbonated beverage",
    price: 30,
    originalPrice: 35,
    category: "beverages",
    subcategory: "soft-drinks",
    image: "https://images.unsplash.com/photo-1600803936560-2e971bff0c77?w=400",
    stock: 150,
    rating: { average: 4.2, count: 200 },
    tags: ["drink", "refreshing", "cold"]
  },
  {
    name: "Tata Tea Premium (500g)",
    description: "Premium blend of black tea leaves",
    price: 180,
    originalPrice: 200,
    category: "beverages",
    subcategory: "tea-coffee",
    image: "https://images.unsplash.com/photo-1570689009526-e72b9c7f98e9?w=400",
    stock: 80,
    rating: { average: 4.5, count: 150 },
    tags: ["tea", "black-tea", "premium"]
  },
  {
    name: "Nescafe Coffee (200g)",
    description: "Instant coffee powder for quick brewing",
    price: 220,
    originalPrice: 250,
    category: "beverages",
    subcategory: "tea-coffee",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400",
    stock: 70,
    rating: { average: 4.4, count: 130 },
    tags: ["coffee", "instant", "brew"]
  },
  {
    name: "Mineral Water (1L)",
    description: "Purified mineral water in eco-friendly bottle",
    price: 20,
    originalPrice: 25,
    category: "beverages",
    subcategory: "water",
    image: "https://images.unsplash.com/photo-1544197480-9c1b33e6977d?w=400",
    stock: 300,
    rating: { average: 4.1, count: 180 },
    tags: ["water", "mineral", "hydration"]
  },

  // Household
  {
    name: "Samsung Galaxy S24",
    description: "Latest Samsung smartphone with advanced features",
    price: 79999,
    originalPrice: 89999,
    category: "household",
    subcategory: "electronics",
    image: "https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?w=400",
    stock: 25,
    rating: { average: 4.7, count: 85 },
    tags: ["smartphone", "android", "premium"],
  },
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with air cushioning",
    price: 8995,
    originalPrice: 11995,
    category: "household",
    subcategory: "fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    stock: 40,
    rating: { average: 4.6, count: 150 },
    tags: ["shoes", "running", "nike"],
  },
  {
    name: "Kitchen Chimney",
    description: "6x1200 CFM suction kitchen chimney",
    price: 12999,
    originalPrice: 15999,
    category: "household",
    subcategory: "kitchen-appliances",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400",
    stock: 30,
    rating: { average: 4.4, count: 65 },
    tags: ["chimney", "kitchen", "appliance"],
  },
  {
    name: "Detergent Powder (1kg)",
    description: "Effective detergent for stain removal",
    price: 150,
    originalPrice: 180,
    category: "household",
    subcategory: "cleaning",
    image: "https://images.unsplash.com/photo-1596672783325-e7bf1da17e02?w=400",
    stock: 200,
    rating: { average: 4.3, count: 140 },
    tags: ["detergent", "cleaning", "laundry"]
  },

  // Personal Care
  {
    name: "Dettol Hand Sanitizer",
    description: "Alcohol-based hand sanitizer for protection",
    price: 75,
    originalPrice: 90,
    category: "personal-care",
    subcategory: "hygiene",
    image: "https://images.unsplash.com/photo-1584373365716-ba1c1d0d22c6?w=400",
    stock: 200,
    rating: { average: 4.4, count: 180 },
    tags: ["sanitizer", "protection", "health"],
  },
  {
    name: "Lakme Absolute Matte Melt",
    description: "Long-lasting matte lipstick",
    price: 599,
    originalPrice: 699,
    category: "personal-care",
    subcategory: "makeup",
    image: "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?w=400",
    stock: 80,
    rating: { average: 4.3, count: 120 },
    tags: ["lipstick", "makeup", "matte"]
  },
  {
    name: "Dabur Chyawanprash",
    description: "Ayurvedic immunity booster",
    price: 320,
    originalPrice: 350,
    category: "personal-care",
    subcategory: "health",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
    stock: 150,
    rating: { average: 4.6, count: 200 },
    tags: ["ayurvedic", "immunity", "health"],
  },
  {
    name: "Protein Whey Powder",
    description: "Premium whey protein for muscle building",
    price: 2499,
    originalPrice: 2999,
    category: "personal-care",
    subcategory: "fitness",
    image: "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400",
    stock: 75,
    rating: { average: 4.7, count: 90 },
    tags: ["protein", "fitness", "supplements"],
  },

  // Baby Care
  {
    name: "Diapers (Size M - Pack of 30)",
    description: "Soft and absorbent diapers for babies",
    price: 799,
    originalPrice: 899,
    category: "baby-care",
    subcategory: "diapers",
    image: "https://images.unsplash.com/photo-1602024242516-fbc9c4e4c34e?w=400",
    stock: 100,
    rating: { average: 4.5, count: 120 },
    tags: ["diaper", "baby", "absorbent"]
  },
  {
    name: "Baby Shampoo (200ml)",
    description: "Gentle shampoo for baby's delicate hair",
    price: 180,
    originalPrice: 200,
    category: "baby-care",
    subcategory: "hygiene",
    image: "https://images.unsplash.com/photo-1606830733744-0ad3cd308e5c?w=400",
    stock: 150,
    rating: { average: 4.4, count: 95 },
    tags: ["shampoo", "baby", "gentle"]
  },

  // Pet Care
  {
    name: "Dog Food (5kg)",
    description: "Nutritious dry food for adult dogs",
    price: 899,
    originalPrice: 999,
    category: "pet-care",
    subcategory: "food",
    image: "https://images.unsplash.com/photo-1547643146-7d68f4ec95fe?w=400",
    stock: 80,
    rating: { average: 4.6, count: 75 },
    tags: ["dog-food", "pet", "nutrition"]
  },
  {
    name: "Cat Toys Set",
    description: "Interactive toys for cats to play with",
    price: 299,
    originalPrice: 350,
    category: "pet-care",
    subcategory: "accessories",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400",
    stock: 60,
    rating: { average: 4.3, count: 55 },
    tags: ["cat-toys", "pet", "play"]
  }
];

async function seedProducts() {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert new products
    const products = await Product.insertMany(productsData);
    console.log(`✅ Seeded ${products.length} products successfully!`);

    // Display summary
    const categories = [...new Set(products.map(p => p.category))];
    console.log('\n📊 Product Categories Added:');
    categories.forEach(cat => {
      const count = products.filter(p => p.category === cat).length;
      console.log(`  • ${cat}: ${count} products`);
    });

    console.log('\n🚀 Ready for deployment!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();