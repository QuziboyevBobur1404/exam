import { Wishlist } from "../../database/models/wishlist.model.js";
import { WishlistItem } from "../../database/models/wishlist-item.model.js";
import { CartItem } from "../../database/models/cart-item.model.js";
import { Cart } from "../../database/models/cart.model.js";
import { Product } from "../../database/models/product.model.js";
// helper
const getOrCreateWishlist = async (userId) => {
    let wishlist = await Wishlist.findOne({ where: { user_id: userId } });
    if (!wishlist) {
        wishlist = await Wishlist.create({ user_id: userId });
    }
    return wishlist;
};
// 📄 get wishlist
export const getWishlist = async (userId) => {
    const wishlist = await getOrCreateWishlist(userId);
    return await Wishlist.findByPk(wishlist.id, {
        include: [
            {
                model: WishlistItem,
                as: "items",
                include: [{ model: Product, as: "product" }],
            },
        ],
    });
};
// ❤️ add
export const addToWishlist = async (userId, productId) => {
    const wishlist = await getOrCreateWishlist(userId);
    const exists = await WishlistItem.findOne({
        where: { wishlist_id: wishlist.id, product_id: productId },
    });
    if (exists)
        return exists;
    return await WishlistItem.create({
        wishlist_id: wishlist.id,
        product_id: productId,
    });
};
// ❌ remove
export const removeFromWishlist = async (userId, productId) => {
    const wishlist = await getOrCreateWishlist(userId);
    await WishlistItem.destroy({
        where: { wishlist_id: wishlist.id, product_id: productId },
    });
};
// 🔥 move all to cart
export const moveAllToCart = async (userId) => {
    const wishlist = await getOrCreateWishlist(userId);
    // cartni topamiz yoki yaratamiz
    let cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart)
        cart = await Cart.create({ user_id: userId });
    const items = await WishlistItem.findAll({
        where: { wishlist_id: wishlist.id },
    });
    for (const item of items) {
        const existing = await CartItem.findOne({
            where: {
                cart_id: cart.id,
                product_id: item.product_id,
            },
        });
        if (existing) {
            existing.quantity += 1;
            await existing.save();
        }
        else {
            await CartItem.create({
                cart_id: cart.id,
                product_id: item.product_id,
                quantity: 1,
            });
        }
    }
    // wishlistni tozalaymiz
    await WishlistItem.destroy({
        where: { wishlist_id: wishlist.id },
    });
};
//# sourceMappingURL=wishlist.service.js.map