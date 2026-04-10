import * as WishlistService from "./wishlist.service.js";
export const getWishlist = async (req, res) => {
    const data = await WishlistService.getWishlist(req.user.id);
    res.json(data);
};
export const add = async (req, res) => {
    const item = await WishlistService.addToWishlist(req.user.id, +req.params.productId);
    res.json(item);
};
export const remove = async (req, res) => {
    await WishlistService.removeFromWishlist(req.user.id, +req.params.productId);
    res.json({ message: "Removed" });
};
export const moveAll = async (req, res) => {
    await WishlistService.moveAllToCart(req.user.id);
    res.json({ message: "Moved to cart" });
};
//# sourceMappingURL=wishlist.controller.js.map