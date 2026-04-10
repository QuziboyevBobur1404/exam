import { Cart } from "../../database/models/cart.model.js";
import { CartItem } from "../../database/models/cart-item.model.js";
import { Product } from "../../database/models/product.model.js";
// 🛒 get or create cart
const getOrCreateCart = async (userId) => {
    let cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
        cart = await Cart.create({ user_id: userId });
    }
    return cart;
};
// 📦 get cart
export const getCart = async (userId) => {
    const cart = await getOrCreateCart(userId);
    return await Cart.findByPk(cart.id, {
        include: [
            {
                model: CartItem,
                as: "items",
                include: [{ model: Product, as: "product" }],
            },
        ],
    });
};
// ➕ add item
export const addToCart = async (userId, productId) => {
    const cart = await getOrCreateCart(userId);
    const existingItem = await CartItem.findOne({
        where: { cart_id: cart.id, product_id: productId },
    });
    if (existingItem) {
        existingItem.quantity += 1;
        await existingItem.save();
        return existingItem;
    }
    return await CartItem.create({
        cart_id: cart.id,
        product_id: productId,
        quantity: 1,
    });
};
// ✏️ update quantity
export const updateQuantity = async (itemId, quantity) => {
    const item = await CartItem.findByPk(itemId);
    if (!item)
        throw new Error("Item not found");
    item.quantity = quantity;
    await item.save();
    return item;
};
// ❌ remove item
export const removeItem = async (itemId) => {
    const item = await CartItem.findByPk(itemId);
    if (!item)
        throw new Error("Item not found");
    await item.destroy();
};
// 🧹 clear cart
export const clearCart = async (userId) => {
    const cart = await getOrCreateCart(userId);
    await CartItem.destroy({
        where: { cart_id: cart.id },
    });
};
//# sourceMappingURL=cart.service.js.map