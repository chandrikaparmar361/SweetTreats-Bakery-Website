
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Product = require("./models/Product");
const productRoutes = require("./routes/productRoutes");
const contactRoutes = require("./routes/contactRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to SweetTreats API!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "SweetTreats API is running",
    database: mongoose.connection.readyState === 1
      ? "Connected"
      : "Disconnected"
  });
});

app.use("/api/products", productRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/orders", orderRoutes);

// 20 Bakery Products
const sampleProducts = [
  {
    name: "Velvet Rose Cake",
    category: "Cakes",
    price: 850,
    quantity: 8,
    description: "Soft vanilla sponge with rose cream.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000"
  },
  {
    name: "Chocolate Truffle Cake",
    category: "Cakes",
    price: 950,
    quantity: 10,
    description: "Rich chocolate cake with smooth ganache.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000"
  },
  {
    name: "Strawberry Shortcake",
    category: "Cakes",
    price: 620,
    quantity: 7,
    description: "Vanilla sponge with strawberry cream.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1000"
  },
  {
    name: "Black Forest Cake",
    category: "Cakes",
    price: 780,
    quantity: 9,
    description: "Chocolate sponge with cream and cherries.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000"
  },
  {
    name: "Red Velvet Cake",
    category: "Cakes",
    price: 899,
    quantity: 6,
    description: "Red velvet cake with cream cheese frosting.",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=1000"
  },
  {
    name: "Berry Bliss Cupcakes",
    category: "Cupcakes",
    price: 180,
    quantity: 20,
    description: "Fluffy cupcakes with berry frosting.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1000"
  },
  {
    name: "Chocolate Cupcakes",
    category: "Cupcakes",
    price: 150,
    quantity: 18,
    description: "Chocolate cupcakes with creamy topping.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=1000"
  },
  {
    name: "Vanilla Dream Cupcakes",
    category: "Cupcakes",
    price: 120,
    quantity: 15,
    description: "Vanilla cupcakes with delicious cream.",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=1000"
  },
  {
    name: "Chocolate Dream Tart",
    category: "Desserts",
    price: 260,
    quantity: 12,
    description: "Crispy tart filled with chocolate ganache.",
    image: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=1000"
  },
  {
    name: "Classic Butter Croissant",
    category: "Pastries",
    price: 110,
    quantity: 25,
    description: "Golden and flaky butter croissant.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1000"
  },
  {
    name: "Cinnamon Sweet Rolls",
    category: "Pastries",
    price: 150,
    quantity: 16,
    description: "Fresh cinnamon rolls with sweet glaze.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000"
  },
  {
    name: "Blueberry Muffin",
    category: "Muffins",
    price: 130,
    quantity: 14,
    description: "Soft muffin filled with blueberries.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=1000"
  },
  {
    name: "Chocolate Donut",
    category: "Donuts",
    price: 90,
    quantity: 30,
    description: "Soft donut covered with chocolate glaze.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1000"
  },
  {
    name: "Strawberry Donut",
    category: "Donuts",
    price: 100,
    quantity: 22,
    description: "Sweet donut with strawberry icing.",
    image: "https://images.unsplash.com/photo-1533910534207-90f31029a78e?w=1000"
  },
  {
    name: "Choco Chip Cookies",
    category: "Cookies",
    price: 120,
    quantity: 25,
    description: "Crunchy cookies loaded with chocolate chips.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=1000"
  },
  {
    name: "Butter Cookies",
    category: "Cookies",
    price: 100,
    quantity: 20,
    description: "Freshly baked buttery cookies.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1000"
  },
  {
    name: "Oreo Cheesecake",
    category: "Desserts",
    price: 320,
    quantity: 10,
    description: "Creamy cheesecake with Oreo flavour.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=1000"
  },
  {
    name: "Caramel Pudding",
    category: "Desserts",
    price: 140,
    quantity: 18,
    description: "Smooth and creamy caramel pudding.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1000"
  },
  {
    name: "Lemon Tart",
    category: "Pastries",
    price: 190,
    quantity: 12,
    description: "Sweet and tangy lemon tart.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=1000"
  },
  {
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 160,
    quantity: 20,
    description: "Rich and fudgy chocolate brownie.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000"
  }
];

async function startServer() {
  try {
    await mongoose.connect(
      process.env.MONGO_URI ||
      "mongodb://127.0.0.1:27017/SweetTreats"
    );

    console.log("MongoDB Connected Successfully!");

    const existingProducts = await Product.find({}, "name");
    const existingNames = existingProducts.map(
      product => product.name
    );

    const newProducts = sampleProducts.filter(
      product => !existingNames.includes(product.name)
    );

    if (newProducts.length > 0) {
      await Product.insertMany(newProducts);
      console.log(`${newProducts.length} sample products inserted.`);
    } else {
      console.log("All sample products already exist.");
    }

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("Server Error:", error.message);
    process.exit(1);
  }
}

startServer();
