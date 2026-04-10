// ← Category AVVAL import qilinsin
import { Category }     from "./category.model.js";
import { User }         from "./user.model.js";
import { Product }      from "./product.model.js";
import { Wishlist }     from "./wishlist.model.js";
import { WishlistItem } from "./wishlist-item.model.js";
import { Cart }         from "./cart.model.js";
import { CartItem }     from "./cart-item.model.js";
import { Order }        from "./order.model.js";
import { OrderItem }    from "./order-item.model.js";

// ─── User ↔ Cart ──────────────────────────────────────
User.hasOne(Cart,     { foreignKey: "user_id", as: "cart" });
Cart.belongsTo(User,  { foreignKey: "user_id" });

// ─── Cart ↔ CartItem ↔ Product ────────────────────────
Cart.hasMany(CartItem,      { foreignKey: "cart_id",    as: "items" });
CartItem.belongsTo(Cart,    { foreignKey: "cart_id" });
CartItem.belongsTo(Product, { foreignKey: "product_id", as: "product" });
Product.hasMany(CartItem,   { foreignKey: "product_id" });

// ─── User ↔ Wishlist ──────────────────────────────────
User.hasOne(Wishlist,     { foreignKey: "user_id", as: "wishlist" });
Wishlist.belongsTo(User,  { foreignKey: "user_id" });

// ─── Wishlist ↔ WishlistItem ↔ Product ───────────────
Wishlist.hasMany(WishlistItem,      { foreignKey: "wishlist_id", as: "items" });
WishlistItem.belongsTo(Wishlist,    { foreignKey: "wishlist_id" });
WishlistItem.belongsTo(Product,     { foreignKey: "product_id",  as: "product" });
Product.hasMany(WishlistItem,       { foreignKey: "product_id" });

// ─── User ↔ Order ─────────────────────────────────────
User.hasMany(Order,   { foreignKey: "user_id", as: "orders" });
Order.belongsTo(User, { foreignKey: "user_id" });

// ─── Order ↔ OrderItem ↔ Product ─────────────────────
Order.hasMany(OrderItem,      { foreignKey: "order_id",   as: "items" });
OrderItem.belongsTo(Order,    { foreignKey: "order_id" });
OrderItem.belongsTo(Product,  { foreignKey: "product_id", as: "product" });
Product.hasMany(OrderItem,    { foreignKey: "product_id" });

// ─── Category ↔ Product ───────────────────────────────
Category.hasMany(Product,    { foreignKey: "category_id", as: "products" });
Product.belongsTo(Category,  { foreignKey: "category_id", as: "category" });

export {
  User, Product, Wishlist, WishlistItem,
  Cart, CartItem, Category, Order, OrderItem,
};
