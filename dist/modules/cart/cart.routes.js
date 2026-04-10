import { Router } from "express";
import * as CartController from "./cart.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
const router = Router();
router.use(authMiddleware); // 🔒 hammasi protected
router.get("/", CartController.getCart);
router.post("/items", CartController.addItem);
router.patch("/items/:id", CartController.updateItem);
router.delete("/items/:id", CartController.removeItem);
router.delete("/", CartController.clear);
export default router;
//# sourceMappingURL=cart.routes.js.map