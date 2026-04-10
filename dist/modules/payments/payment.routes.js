import { Router } from "express";
import * as PaymentController from "./payment.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
const router = Router();
router.use(authMiddleware);
router.get("/:orderId/status", PaymentController.getStatus);
export default router;
//# sourceMappingURL=payment.routes.js.map