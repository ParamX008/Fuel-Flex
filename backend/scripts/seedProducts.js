const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fuel-flex', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Sample products data (from your original HTML/JS)
const products = [
  // Supplements
  {
    name: "Whey Protein Isolate",
    description: "Premium whey protein isolate for muscle building and recovery",
    price: 2499,
    image: "/Images/prot.jpg",
    category: "supplements",
    features: ["25g Protein per serving", "Fast absorption", "Low carbs", "Gluten-free"],
    stockQuantity: 50,
    tags: ["protein", "whey", "muscle building", "recovery"]
  },
  {
    name: "BCAA Energy Drink",
    description: "Branched-chain amino acids for enhanced performance and recovery",
    price: 1299,
    image: "/Images/BCAA.webp",
    category: "supplements",
    features: ["2:1:1 BCAA ratio", "Energy boost", "Electrolytes", "Zero sugar"],
    stockQuantity: 75,
    tags: ["bcaa", "amino acids", "energy", "performance"]
  },
  {
    name: "Pre-Workout Extreme",
    description: "High-intensity pre-workout formula for maximum performance",
    price: 1899,
    image: "/Images/pre-workout.jpg",
    category: "supplements",
    features: ["Caffeine boost", "Enhanced focus", "Increased endurance", "Beta-alanine"],
    stockQuantity: 40,
    tags: ["pre-workout", "energy", "performance", "focus"]
  },
  {
    name: "Creatine Monohydrate",
    description: "Pure creatine monohydrate for strength and power",
    price: 999,
    image: "/Images/creatine.jpg",
    category: "supplements",
    features: ["5g per serving", "Micronized", "Unflavored", "Third-party tested"],
    stockQuantity: 60,
    tags: ["creatine", "strength", "power", "muscle"]
  },
  {
    name: "Mass Gainer",
    description: "High-calorie mass gainer for lean muscle growth",
    price: 3299,
    image: "/Images/mass-gainer.jpg",
    category: "supplements",
    features: ["1000 calories", "50g protein", "Complex carbs", "Digestive enzymes"],
    stockQuantity: 30,
    tags: ["mass gainer", "calories", "weight gain", "muscle"]
  },

  // Apparel
  {
    name: "Compression T-Shirt",
    description: "High-performance compression shirt for training",
    price: 1299,
    image: "/Images/compression.webp",
    category: "apparel",
    features: ["Moisture-wicking", "Compression fit", "Quick-dry", "Anti-odor"],
    stockQuantity: 25,
    tags: ["compression", "shirt", "training", "moisture-wicking"]
  },
  {
    name: "Training Shorts",
    description: "Comfortable training shorts with stretch fabric",
    price: 899,
    image: "/Images/shorts.jpg",
    category: "apparel",
    features: ["4-way stretch", "Elastic waistband", "Side pockets", "Lightweight"],
    stockQuantity: 35,
    tags: ["shorts", "training", "stretch", "comfortable"]
  },
  {
    name: "Gym Hoodie",
    description: "Premium hoodie for post-workout comfort",
    price: 2199,
    image: "/Images/hoodie.jpg",
    category: "apparel",
    features: ["Cotton blend", "Kangaroo pocket", "Drawstring hood", "Ribbed cuffs"],
    stockQuantity: 20,
    tags: ["hoodie", "cotton", "comfort", "casual"]
  },
  {
    name: "Training Tank Top",
    description: "Breathable tank top for intense workouts",
    price: 799,
    image: "/Images/tank.jpg",
    category: "apparel",
    features: ["Breathable fabric", "Racerback design", "Lightweight", "Quick-dry"],
    stockQuantity: 40,
    tags: ["tank top", "breathable", "workout", "lightweight"]
  },
  {
    name: "Yoga Leggings",
    description: "High-waisted yoga leggings with compression",
    price: 1599,
    image: "/Images/leggings.jpg",
    category: "apparel",
    features: ["High-waisted", "Compression fit", "Non-see-through", "Phone pocket"],
    stockQuantity: 30,
    tags: ["leggings", "yoga", "compression", "high-waisted"]
  },

  // Accessories
  {
    name: "Gym Bag",
    description: "Spacious gym bag with multiple compartments",
    price: 1499,
    image: "/Images/gym-bag.jpg",
    category: "accessories",
    features: ["Multiple compartments", "Shoe compartment", "Water bottle holder", "Durable"],
    stockQuantity: 15,
    tags: ["gym bag", "storage", "compartments", "durable"]
  },
  {
    name: "Protein Shaker",
    description: "BPA-free protein shaker with mixing ball",
    price: 299,
    image: "/Images/shaker.jpg",
    category: "accessories",
    features: ["BPA-free", "Leak-proof", "Mixing ball", "Measurement marks"],
    stockQuantity: 100,
    tags: ["shaker", "protein", "bpa-free", "leak-proof"]
  },
  {
    name: "Resistance Bands Set",
    description: "Complete resistance bands set for home workouts",
    price: 799,
    image: "/Images/resistance-bands.jpg",
    category: "accessories",
    features: ["5 resistance levels", "Door anchor", "Handles included", "Exercise guide"],
    stockQuantity: 50,
    tags: ["resistance bands", "home workout", "portable", "exercise"]
  },
  {
    name: "Lifting Gloves",
    description: "Padded lifting gloves for better grip and protection",
    price: 599,
    image: "/Images/gloves.jpg",
    category: "accessories",
    features: ["Padded palms", "Breathable mesh", "Wrist support", "Non-slip grip"],
    stockQuantity: 45,
    tags: ["gloves", "lifting", "grip", "protection"]
  },
  {
    name: "Foam Roller",
    description: "High-density foam roller for muscle recovery",
    price: 1199,
    image: "/Images/foam-roller.jpg",
    category: "accessories",
    features: ["High-density foam", "Textured surface", "Muscle recovery", "Portable"],
    stockQuantity: 25,
    tags: ["foam roller", "recovery", "massage", "muscle"]
  }
];

const seedProducts = async () => {
  try {
    console.log('Connecting to database...');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products created successfully!`);

    // Log created products
    createdProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category}) - ₹${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();