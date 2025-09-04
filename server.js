import dotenv from "dotenv";
import app from "./app.js";
import axios from "axios";
// Load env vars
dotenv.config();

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
