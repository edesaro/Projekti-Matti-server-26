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
  const id = req.params.id;
  const user = await getUserById(id);

  if (!user) return res.status(404).json({ error: "user not found" });

  res.json(user);
};

// POST /api/users (rekisteröinti)
export const postUser = async (req, res) => {
  const { username, password, email } = req.body;

  if (!(username && password && email)) {
    return res.status(400).json({ error: "required fields missing" });
  }

  const existing = await findUserByUsername(username);
  if (existing) {
    return res.status(400).json({ error: "username already exists" });
  }

  // Hashaa salasana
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
  const id = req.params.id;
  await updateUser(id, req.body);
  res.json({ message: "user updated" });
};

// DELETE /api/users/:id
export const deleteUserById = async (req, res) => {
  const id = req.params.id;
  await deleteUser(id);
  res.json({ message: "user deleted" });
};

// POST /api/login
export const postLogin = async (req, res) => {
  const { username, password } = req.body;

  const user = await findUserByUsername(username);
  if (!user) return res.status(404).json({ error: "user not found" });

  // Tarkista salasana bcryptillä
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(403).json({ error: "invalid password" });

  // Poista salasana vastauksesta
  delete user.password;

  // Luo token
  const token = jwt.sign(
    { user_id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.json({ message: "login ok", user, token });
};

// GET /api/users/me
export const getMe = (req, res) => {
  res.json(req.user);
};
