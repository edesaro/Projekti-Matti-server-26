import express from "express";
import {
  getUsers,
  getUserByIdController,
  postUser,
  putUserById,
  deleteUserById,
  postLogin,
  getMe
} from "../controllers/user-controller.js";

const router = express.Router();

// LOGIN
router.post("/login", postLogin);

// USERS CRUD
router.get("/", getUsers);
router.post("/", postUser);

// AUTH TEST (must be before parameterized routes)
router.get("/me", getMe);

router.get("/:id", getUserByIdController);
router.put("/:id", putUserById);
router.delete("/:id", deleteUserById);

export default router;
