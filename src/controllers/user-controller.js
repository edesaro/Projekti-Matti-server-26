import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
  getAllUsers,
  getUserById,
  createUser,
  findUserByUsername,
  updateUser,
  deleteUser
} from "../models/user-model.js";

// GET /api/users
export const getUsers = async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
};

// GET /api/users/:id
export const getUserByIdController = async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: "invalid user id" });
  }

  const user = await getUserById(id);
  if (!user) return res.status(404).json({ error: "user not found" });

  res.json(user);
};

// POST /api/users (register)
export const postUser = async (req, res) => {
  const { username, password, email } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: "username, email and password required" });
  }

  if (!email.includes("@")) {
    return res.status(400).json({ error: "invalid email format" });
  }

  const existing = await findUserByUsername(username);
  if (existing) {
    return res.status(400).json({ error: "username already exists" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const id = await createUser({
    username,
    password: hashedPassword,
    email
  });

  res.status(201).json({ message: "new user added", user_id: id });
};

// PUT /api/users/:id
export const putUserById = async (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "invalid user id" });
  }

  const { email } = req.body;
  if (email && !email.includes("@")) {
    return res.status(400).json({ error: "invalid email format" });
  }

  await updateUser(id, req.body);
  res.json({ message: "user updated" });
};

// DELETE /api/users/:id
export const deleteUserById = async (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "invalid user id" });
  }

  await deleteUser(id);
  res.json({ message: "user deleted" });
};

// POST /api/users/login
export const postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "username and password required" });
    }

    const user = await findUserByUsername(username);
    if (!user) {
      return res.status(401).json({ error: "invalid username or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "invalid username or password" });
    }

    // HUOM: user.user_id, EI user.id
    const token = jwt.sign(
      { user_id: user.user_id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    const safeUser = { ...user };
    delete safeUser.password;

    return res.json({
      message: "login ok",
      user: safeUser,
      token
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "server error" });
  }
};

// GET /api/users/me
export const getMe = (req, res) => {
  res.json(req.user);
};
