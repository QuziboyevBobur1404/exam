import { Router } from "express";
import * as WishlistController from "./wishlist.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
const router = Router();
router.use(authMiddleware);
router.get("/", WishlistController.getWishlist);
// move-all MUST be before /:productId — otherwise Express matches it as productId
router.post("/move-all-to-cart", WishlistController.moveAll);
router.post("/:productId", WishlistController.add);
router.delete("/:productId", WishlistController.remove);
export default router;
//# sourceMappingURL=wishlist.routes.js.map