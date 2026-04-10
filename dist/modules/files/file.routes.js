import { Router } from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import * as FileController from "./file.controller.js";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, path.join(__dirname, "../../../uploads/general")),
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });
const router = Router();
router.post("/upload", authMiddleware, upload.single("file"), FileController.uploadFile);
export default router;
//# sourceMappingURL=file.routes.js.map