import {
  listAllEntries,
  findEntryById,
  addEntry,
  updateEntryById,
  deleteEntryById
} from "../models/entry-model.js";

// Hakee kirjautuneen käyttäjän kaikki entryt
export const getEntries = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const result = await listAllEntries(userId);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Hakee yhden entryn, mutta vain jos se kuuluu käyttäjälle
export const getEntryById = async (req, res) => {
  try {
    const entry = await findEntryById(req.params.id);

    if (!entry) return res.sendStatus(404);
    if (entry.user_id !== req.user.user_id)
      return res.status(403).json({ error: "Not allowed" });

    res.json(entry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lisää uuden entryn kirjautuneelle käyttäjälle
export const postEntry = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { entry_date, mood, weight, sleep_hours, notes } = req.body;

    if (!entry_date)
      return res.status(400).json({ error: "entry_date required" });

    const result = await addEntry({
      user_id: userId,
      entry_date,
      mood,
      weight,
      sleep_hours,
      notes
    });

    res.status(201).json({ message: "New entry added", ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Päivittää entryn, mutta vain jos se kuuluu käyttäjälle
export const updateEntry = async (req, res) => {
  try {
    const entry = await findEntryById(req.params.id);

    if (!entry) return res.sendStatus(404);
    if (entry.user_id !== req.user.user_id)
      return res.status(403).json({ error: "Not allowed" });

    const result = await updateEntryById(req.params.id, req.body);
    res.json({ message: "Entry updated", ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Poistaa entryn, mutta vain jos se kuuluu käyttäjälle
export const deleteEntry = async (req, res) => {
  try {
    const entry = await findEntryById(req.params.id);

    if (!entry) return res.sendStatus(404);
    if (entry.user_id !== req.user.user_id)
      return res.status(403).json({ error: "Not allowed" });

    await deleteEntryById(req.params.id);
    res.json({ message: "Entry deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
