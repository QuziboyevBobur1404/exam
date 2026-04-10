import * as CartService from "./cart.service.js";
export const getCart = async (req, res) => {
    const cart = await CartService.getCart(req.user.id);
    res.json(cart);
};
export const addItem = async (req, res) => {
    const item = await CartService.addToCart(req.user.id, req.body.productId);
    res.json(item);
};
export const updateItem = async (req, res) => {
    const item = await CartService.updateQuantity(+req.params.id, req.body.quantity);
    res.json(item);
};
export const removeItem = async (req, res) => {
    await CartService.removeItem(+req.params.id);
    res.json({ message: "Removed" });
};
export const clear = async (req, res) => {
    await CartService.clearCart(req.user.id);
    res.json({ message: "Cart cleared" });
};
//# sourceMappingURL=cart.controller.js.map