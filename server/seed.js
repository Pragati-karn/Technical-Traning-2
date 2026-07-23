import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

dotenv.config();

const sampleCategories = [
  {
    name: 'Fresh Vegetables',
    description: 'Farm-fresh organic vegetables delivered daily',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Fresh Fruits',
    description: 'Juicy, sweet and fresh seasonal fruits',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Dairy & Eggs',
    description: 'Fresh milk, butter, cheese, paneer, and eggs',
    image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Bakery & Bread',
    description: 'Artisanal breads, buns, cakes, and bakery treats',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Beverages & Drinks',
    description: 'Juices, soft drinks, tea, coffee, and energy drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Snacks & Munchies',
    description: 'Chips, biscuits, dry fruits, and packaged snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&auto=format&fit=crop&q=80',
  },
];

export const seedDatabase = async () => {
  try {
    console.log('Seeding Database...');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});

    // Seed Admin & User
    const adminUser = await User.create({
      name: 'Store Admin',
      email: 'admin@grocery.com',
      password: 'adminpassword123',
      role: 'admin',
      phone: '9876543210',
      address: {
        fullName: 'Store Admin',
        mobile: '9876543210',
        houseNo: 'Flat 101',
        street: 'MG Road, Indiranagar',
        landmark: 'Near Metro Station',
        city: 'Bengaluru',
        district: 'Bengaluru Urban',
        state: 'Karnataka',
        pinCode: '560038',
        country: 'India',
      },
    });

    const customerUser = await User.create({
      name: 'Rajesh Kumar',
      email: 'customer@grocery.com',
      password: 'customerpassword123',
      role: 'customer',
      phone: '9123456789',
      address: {
        fullName: 'Rajesh Kumar',
        mobile: '9123456789',
        houseNo: 'House No 42',
        street: 'Green Park, Block C',
        landmark: 'Opposite Central Park',
        city: 'New Delhi',
        district: 'South Delhi',
        state: 'Delhi',
        pinCode: '110016',
        country: 'India',
      },
    });

    // Seed Categories
    const createdCategories = await Category.insertMany(sampleCategories);
    const catMap = {};
    createdCategories.forEach((c) => {
      catMap[c.name] = c._id;
    });

    // Seed Products with INR prices as specified in requirement 2
    const sampleProducts = [
      {
        name: 'Whole Pasteurized Fresh Milk',
        description: 'Rich creamy farm-fresh pasteurized milk',
        price: 60,
        discountPrice: 55,
        category: catMap['Dairy & Eggs'],
        stock: 80,
        unit: '1 Liter',
        image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.8,
      },
      {
        name: 'Whole Wheat Sandwich Bread',
        description: 'Freshly baked 100% whole grain wheat bread loaf',
        price: 45,
        discountPrice: 40,
        category: catMap['Bakery & Bread'],
        stock: 50,
        unit: '400 g pack',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.6,
      },
      {
        name: 'Premium Basmati Rice',
        description: 'Long grain aromatic aged Basmati rice',
        price: 499,
        discountPrice: 449,
        category: catMap['Snacks & Munchies'],
        stock: 40,
        unit: '5 kg bag',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.9,
      },
      {
        name: 'Refined White Sugar',
        description: 'Pure sulphurless crystalline white sugar',
        price: 55,
        discountPrice: 50,
        category: catMap['Snacks & Munchies'],
        stock: 60,
        unit: '1 kg pack',
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80',
        isFeatured: false,
        rating: 4.5,
      },
      {
        name: 'Pure Mustard Cooking Oil',
        description: 'Cold-pressed traditional mustard oil rich in omega-3',
        price: 180,
        discountPrice: 165,
        category: catMap['Snacks & Munchies'],
        stock: 45,
        unit: '1 Liter pouch',
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.7,
      },
      {
        name: 'Farm Fresh White Eggs',
        description: 'Farm-raised fresh white eggs high in protein',
        price: 90,
        discountPrice: 80,
        category: catMap['Dairy & Eggs'],
        stock: 70,
        unit: 'Pack of 12',
        image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.8,
      },
      {
        name: 'Organic Fresh Palak (Spinach)',
        description: 'Crisp green spinach leaves packed with iron',
        price: 30,
        discountPrice: 25,
        category: catMap['Fresh Vegetables'],
        stock: 50,
        unit: '250 g bunch',
        image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.8,
      },
      {
        name: 'Fresh Farm Tomatoes',
        description: 'Ripe red juicy tomatoes ideal for daily Indian curries',
        price: 40,
        discountPrice: 35,
        category: catMap['Fresh Vegetables'],
        stock: 60,
        unit: '1 kg',
        image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.6,
      },
      {
        name: 'Fresh Ratnagiri Alphonso Mangoes',
        description: 'Premium sweet Alphonso mangoes direct from Konkan orchards',
        price: 799,
        discountPrice: 699,
        category: catMap['Fresh Fruits'],
        stock: 30,
        unit: '1 Box (12 pcs)',
        image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.9,
      },
      {
        name: 'Premium Assam CTC Leaf Tea',
        description: 'Strong aromatic black tea leaves grown in Assam gardens',
        price: 220,
        discountPrice: 199,
        category: catMap['Beverages & Drinks'],
        stock: 40,
        unit: '500 g pack',
        image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.8,
      },
      {
        name: 'Authentic South Indian Filter Coffee',
        description: 'Blend of roasted dark coffee beans with chicory',
        price: 350,
        discountPrice: 320,
        category: catMap['Beverages & Drinks'],
        stock: 35,
        unit: '200 g jar',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
        isFeatured: true,
        rating: 4.9,
      },
    ];

    await Product.insertMany(sampleProducts);

    console.log('Seed Successful!');
    return {
      message: 'Database seeded successfully',
      admin: { email: adminUser.email, password: 'adminpassword123' },
      customer: { email: customerUser.email, password: 'customerpassword123' },
    };
  } catch (error) {
    console.error('Seed Error:', error.message);
    throw error;
  }
};

if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  mongoose
    .connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/grocery_db')
    .then(async () => {
      await seedDatabase();
      process.exit();
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
