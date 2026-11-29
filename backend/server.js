const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const router = express.Router();
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const recipeRoutes = require('./routes/recipeRoutes')
const commentRoutes = require('./routes/commentRoutes')
const notificationRoutes = require('./routes/notificationRoutes')
const path = require('path');

dotenv.config();

// connect mongodb atlas
const connectDB = async () => {
  try {
     mongoose.set('strictQuery', false);
     await mongoose.connect(process.env.MONGODB_URI);
     console.log("MongoDB Connected");
  } catch (error) {
     console.error("Error connecting to MongoDB:", error);
     process.exit(1);
  }
};

connectDB();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use(cookieParser());
app.use(
   cors({
       origin: process.env.ORIGIN,
       methods: ["GET", "PUT", "POST", "DELETE", "PATCH"],
       credentials: true,
   })
);



app.get('/', (req, res) => {
   res.send('Hello World from Express 1!');
});
app.use(router);
app.use("/api/users", (req, res, next) => {
    console.log("Request received:", req.method, req.originalUrl);
    next();
}, require("./routes/userRoutes"));
app.use('/api/recipes', recipeRoutes)
app.use('/api/comments', commentRoutes)
app.use('/api/notifications', notificationRoutes)
app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));

