import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import { logger } from "./middleware/logger.js";
import { connectMongoDB } from "./db/connectMongo.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";
import authRouter from "./routes/authRoutes.js";
import infoRouter from "./routes/infoRoutes.js";
import cartRouter from "./routes/cartRoutes.js";

const PORT = process.env.PORT ?? 3000;

export const app = express();

app.use(cors());
app.use(cookieParser());

app.use(express.json());

app.use(logger);

// Routes
app.use("/api/user", authRouter);
app.use("/api", infoRouter);
app.use("/api/cart", cartRouter);

app.get("/health", (req, res) => {
  res.status(200).json({ message: "OK" });
});

app.use(notFoundHandler);
app.use(errorHandler);

await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server started at PORT: ${PORT}`);
});
