import { Router } from "express";
import * as OrderController from "./order.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
import { roleMiddleware } from "../../common/middleware/role.middleware.js";
const router = Router();
router.use(authMiddleware);
// 👑 admin: update order status
router.patch("/:id/status", roleMiddleware(["admin"]), OrderController.updateStatus);
// 👤 user
router.post("/", OrderController.create);
router.get("/my", OrderController.myOrders);
router.get("/my/:id", OrderController.getOne);
router.patch("/my/:id/cancel", OrderController.cancel);
export default router;
//# sourceMappingURL=order.routes.js.map