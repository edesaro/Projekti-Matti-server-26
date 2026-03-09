import express from 'express';
import {
  getEntries,
  getEntryById,
  postEntry,
  updateEntry,
  deleteEntry
} from '../controllers/entry-controller.js';
// Middleware, joka tarkistaa JWT-tokenin ja lisää käyttäjätiedot requestiin

import { auth } from "../middlewares/auth-middleware.js";
// Router, joka käsittelee kaikki /api/entries -reitit
const entryRouter = express.Router();
// /api/entries (vaatii tokenin)
entryRouter.route('/')
  .get(auth, getEntries)
  .post(auth, postEntry);
//api/entries/:id (vaatii tokenin)
entryRouter.route('/:id')
  .get(auth, getEntryById)
  .put(auth, updateEntry)
  .delete(auth, deleteEntry);

export default entryRouter; // Exportataan router index.js:ään, joka liittää sen osaksi sovellusta
