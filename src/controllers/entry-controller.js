import {
  listAllEntries,
  findEntryById,
  addEntry,
  updateEntryById,
  deleteEntryById
} from "../models/entry-model.js";

// GET /api/entries
export const getEntries = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const result = await listAllEntries(userId);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/entries/:id
export const getEntryById = async (req, res) => {
  try {
    // VALIDATION
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "invalid entry id" });
    }

    const entry = await findEntryById(id);

    if (!entry) return res.sendStatus(404);
    if (entry.user_id !== req.user.user_id)
      return res.status(403).json({ error: "Not allowed" });

    res.json(entry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/entries
export const postEntry = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { entry_date, mood, weight, sleep_hours, notes } = req.body;

    // VALIDATION
    if (!entry_date) {
      return res.status(400).json({ error: "entry_date required" });
    }

    if (!mood && !weight && !sleep_hours && !notes) {
      return res.status(400).json({ error: "at least one field required" });
    }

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

// PUT /api/entries/:id
export const updateEntry = async (req, res) => {
  try {
    // VALIDATION
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "invalid entry id" });
    }

    const { entry_date } = req.body;
    if (entry_date && entry_date.trim() === "") {
      return res.status(400).json({ error: "entry_date cannot be empty" });
    }

    const entry = await findEntryById(id);

    if (!entry) return res.sendStatus(404);
    if (entry.user_id !== req.user.user_id)
      return res.status(403).json({ error: "Not allowed" });

    const result = await updateEntryById(id, req.body);
    res.json({ message: "Entry updated", ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// poistetaan entry id:n perusteella. Jos entry löytyy, poistetaan se ja palautetaan onnistumisviesti json-muodossa. 
// Jos entryä ei löydy, palautetaan 404 status ja error-viesti.
export const deleteEntry = async (req, res) => {
  try {
    // VALIDATION
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "invalid entry id" });
    }

    const entry = await findEntryById(id);

    if (!entry) return res.sendStatus(404);
    if (entry.user_id !== req.user.user_id)
      return res.status(403).json({ error: "Not allowed" });

    await deleteEntryById(id);
    res.json({ message: "Entry deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
