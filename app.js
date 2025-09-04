import express from "express";
import userRoutes from "./routes/userRoutes.js";  // import your routes

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api", userRoutes);


export default app;   // ✅ use export for ES Modules
