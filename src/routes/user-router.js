import express from 'express';
import {
  getUsers,
  getUserByIdController,
  postUser,
  putUserById,
  deleteUserById,
  postLogin
} from '../controllers/user-controller.js';

const userRouter = express.Router();

// /api/users
userRouter.route('/')
  .get(getUsers)      // GET all users
  .post(postUser);    // POST new user

// /api/users/login
userRouter.post('/login', postLogin);

// /api/users/:id
userRouter.route('/:id')
  .get(getUserByIdController)  // GET user by id
  .put(putUserById)            // PUT update user
  .delete(deleteUserById);     // DELETE user

export default userRouter;
