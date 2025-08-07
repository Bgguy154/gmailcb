import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connectDB.js";
import cookieParser from "cookie-parser";
import cors from "cors"; // Correctly imported
import userRoute from "./routes/user.route.js";
import emailRoute from "./routes/email.route.js";

dotenv.config({}); // Load environment variables
connectDB(); // Connect to the database

const PORT = 8000;
const app = express();

// --- CORRECTED ORDER OF MIDDLEWARE ---

// 1. Apply CORS middleware first
// This allows your frontend (http://localhost:5173) to make requests to this backend
app.use(cors({
  origin: "http://localhost:5173", // Your frontend URL (e.g., from Vite)
  credentials: true                // Important if you're sending cookies/auth tokens
}));

// 2. Then apply other global middleware
app.use(express.urlencoded({extended: true})); // To parse URL-encoded bodies (e.g., form data)
app.use(express.json()); // To parse JSON request bodies
app.use(cookieParser()); // To parse cookies from incoming requests

// --- ROUTES ---
// These should come after all global middleware
app.use("/api/v1/user", userRoute);
app.use("/api/v1/email", emailRoute);

// --- SERVER START ---

app.get("/", (req, res) => {
  res.send("API is running");
});
app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
