import { Router } from "express";
import * as CategoryController from "./category.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
import { roleMiddleware } from "../../common/middleware/role.middleware.js";
// ✅ validation
import { validate } from "../../common/middleware/validation.middleware.js";
import { createCategorySchema } from "./category.validation.js";
const router = Router();
// 📄 public
router.get("/", CategoryController.getAll);
// 👑 admin
router.post("/", authMiddleware, roleMiddleware(["admin"]), validate(createCategorySchema), // 🔥 shu yer
CategoryController.create);
export default router;
//# sourceMappingURL=category.routes.js.map