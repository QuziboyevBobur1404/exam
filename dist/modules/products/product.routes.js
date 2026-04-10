import { Router } from "express";
import * as ProductController from "./product.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
import { roleMiddleware } from "../../common/middleware/role.middleware.js";
// ✅ validation
import { validate } from "../../common/middleware/validation.middleware.js";
import { createProductSchema } from "./product.validation.js";
const router = Router();
// 📄 public
router.get("/", ProductController.getAll);
// 👑 admin
router.post("/", authMiddleware, roleMiddleware(["admin"]), validate(createProductSchema), // 🔥 shu yer
ProductController.create);
export default router;
//# sourceMappingURL=product.routes.js.map