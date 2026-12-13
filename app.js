import express from "express";
import cors from "cors";
import userRoutes from "./src/routes/user.routes.js";
import productRoutes from "./src/routes/products.routes.js";
import orderRoutes from "./src/routes/orders.routes.js";
import categoryRoutes from "./src/routes/categories.routes.js";
import paymentRoutes from "./src/routes/payments.routes.js";

const app = express();

app.use(
    cors({
        origin: [process.env.FRONTEND_URL, "http://localhost:5173"],
    })
);
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/payments", paymentRoutes);

export default app;