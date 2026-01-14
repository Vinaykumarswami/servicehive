import dotenv from "dotenv";
import authRoutes from "../src/routes/auth.routes.js";
dotenv.config();

import http from "http";
import app from "./app.js";
import { connectDB } from "./config/db.js";

connectDB();
app.use("/api/auth", authRoutes);


const server = http.createServer(app);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
