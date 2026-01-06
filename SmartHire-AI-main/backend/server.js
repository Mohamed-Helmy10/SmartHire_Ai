import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js";
import { connectDB } from "./config/db.js";
import process from "process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from root directory
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const PORT = process.env.PORT || 5000;

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "SmartHire AI Backend API",
    version: "1.0.0",
    endpoints: {
      register: "POST /api/users/register",
      login: "POST /api/users/login",
      me: "GET /api/users/me (protected)"
    }
  });
});

// Routes
app.use("/api/users", authRoutes);  

(async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
  });
})();
export default app;