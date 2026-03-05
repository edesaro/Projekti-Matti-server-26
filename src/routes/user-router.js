import express from 'express';
import {
  getUsers,
  getUserByIdController,
  postUser,
  putUserById,
  deleteUserById,
  postLogin,
  getMe
} from '../controllers/user-controller.js';

import { auth } from "../middlewares/auth-middleware.js";

const userRouter = express.Router();

// Rekisteröinti (avoin)
userRouter.post('/register', postUser);

// Kirjautuminen (avoin)
userRouter.post('/login', postLogin);

// Nykyinen käyttäjä (vaatii tokenin)
userRouter.get('/me', auth, getMe);

// /api/users (vaatii tokenin)
userRouter.route('/')
  .get(auth, getUsers)
  .post(postUser); // rekisteröinti, voi olla myös /register

// /api/users/:id (vaatii tokenin)
userRouter.route('/:id')
  .get(auth, getUserByIdController)
  .put(auth, putUserById)
  .delete(auth, deleteUserById);

export default userRouter;
