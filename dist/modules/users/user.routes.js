import { Router } from "express";
import * as UserController from "./user.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
import { roleMiddleware } from "../../common/middleware/role.middleware.js";
const router = Router();
router.get("/", authMiddleware, roleMiddleware(["admin"]), UserController.getUsers);
router.patch("/:id/role", authMiddleware, roleMiddleware(["admin"]), UserController.updateRole);
export default router;
//# sourceMappingURL=user.routes.js.map