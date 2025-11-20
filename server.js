const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profile');
const itemsRoutes = require('./routes/items');

dotenv.config();

const app = express();

app.use(cors({
  origin: ["http://localhost:5173","https://ask-project-frontend.vercel.app"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// ENABLE ROUTES
app.use("/api/auth", authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/items', itemsRoutes);

app.get('/', (req, res) => res.send('API up'));

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
