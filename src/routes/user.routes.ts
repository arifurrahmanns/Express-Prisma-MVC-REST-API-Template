import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authMiddleware, UserController.getUsers);
router.get("/:id", UserController.getUser);
router.post("/", UserController.createUser);

export default router;
