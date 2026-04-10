import express from "express";
import cors from "cors";
import authRoutes     from "./modules/auth/auth.routes.js";
import userRoutes     from "./modules/users/user.routes.js";
import categoryRoutes from "./modules/categories/category.routes.js";
import productRoutes  from "./modules/products/product.routes.js";
import cartRoutes     from "./modules/cart/cart.routes.js";
import wishlistRoutes from "./modules/wishlist/wishlist.routes.js";
import orderRoutes    from "./modules/orders/order.routes.js";
import paymentRoutes  from "./modules/payments/payment.routes.js";
import fileRoutes     from "./modules/files/file.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth",       authRoutes);
app.use("/api/v1/users",      userRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/products",   productRoutes);
app.use("/api/v1/cart",       cartRoutes);
app.use("/api/v1/wishlist",   wishlistRoutes);
app.use("/api/v1/orders",     orderRoutes);
app.use("/api/v1/payments",   paymentRoutes);
app.use("/api/v1/files",      fileRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;
