import { Order } from "../../database/models/order.model.js";
import { OrderItem } from "../../database/models/order-item.model.js";
import { Cart } from "../../database/models/cart.model.js";
import { CartItem } from "../../database/models/cart-item.model.js";
import { Product } from "../../database/models/product.model.js";

// 🛒 checkout - cart dan order yaratish
export const createOrder = async (userId: number) => {
  const cart = await Cart.findOne({
    where: { user_id: userId },
    include: [
      {
        model: CartItem,
        as: "items",
        include: [{ model: Product, as: "product" }],
      },
    ],
  });

  if (!cart) throw new Error("Cart is empty");

  // Sequelize association result ni any orqali olamiz
  const items = (cart as any).items as any[];
  if (!items || items.length === 0) throw new Error("Cart is empty");

  // 💰 total hisoblash
  let total = 0;
  for (const item of items) {
    total += item.quantity * item.product.price;
  }

  // 📦 order yaratish
  const order = await Order.create({
    user_id: userId,
    total_price: total,
  } as any);

  // 📦 order items (price snapshot)
  for (const item of items) {
    await OrderItem.create({
      order_id: (order as any).id,
      product_id: item.product.id,
      quantity: item.quantity,
      price: item.product.price,
    } as any);
  }

  // 🧹 cartni tozalash
  await CartItem.destroy({ where: { cart_id: (cart as any).id } });

  return order;
};

// 📄 my orders
export const getMyOrders = async (userId: number) => {
  return await Order.findAll({
    where: { user_id: userId },
    include: [{ model: OrderItem, as: "items" }],
    order: [["createdAt", "DESC"]],
  });
};

// 📄 single order
export const getOrderById = async (id: number, userId: number) => {
  return await Order.findOne({
    where: { id, user_id: userId },
    include: [{ model: OrderItem, as: "items" }],
  });
};

// ❌ cancel
export const cancelOrder = async (id: number, userId: number) => {
  const order = await Order.findOne({ where: { id, user_id: userId } });
  if (!order) throw new Error("Order not found");

  (order as any).status = "cancelled";
  await order.save();
  return order;
};

// 👑 admin: update status
export const updateOrderStatus = async (id: number, status: string) => {
  const order = await Order.findByPk(id);
  if (!order) throw new Error("Order not found");

  (order as any).status = status;
  await order.save();
  return order;
};
