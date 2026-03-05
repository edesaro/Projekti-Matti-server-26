import express from 'express';
import {
  getEntries,
  getEntryById,
  postEntry,
  updateEntry,
  deleteEntry
} from '../controllers/entry-controller.js';

import { auth } from "../middlewares/auth-middleware.js";

const entryRouter = express.Router();

entryRouter.route('/')
  .get(auth, getEntries)
  .post(auth, postEntry);

entryRouter.route('/:id')
  .get(auth, getEntryById)
  .put(auth, updateEntry)
  .delete(auth, deleteEntry);

export default entryRouter;
