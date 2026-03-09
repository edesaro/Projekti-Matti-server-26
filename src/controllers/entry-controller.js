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
    const userId = req.user.user_id; // tokenista
    const result = await listAllEntries(userId);
    return res.json(result);
  } catch (err) {
    console.error("getEntries error:", err);
    return res.status(500).json({ error: "server error" });
  }
};

// GET /api/entries/:id
export const getEntryById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "invalid entry id" });
    }

    const entry = await findEntryById(id);

    if (!entry) {
      return res.status(404).json({ error: "entry not found" });
    }

    if (entry.user_id !== req.user.user_id) {
      return res.status(403).json({ error: "not allowed" });
    }

    return res.json(entry);
  } catch (err) {
    console.error("getEntryById error:", err);
    return res.status(500).json({ error: "server error" });
  }
};

// POST /api/entries
export const postEntry = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { entry_date, mood, weight, sleep_hours, notes } = req.body;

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

    return res.status(201).json({
      message: "new entry added",
      ...result
    });
  } catch (err) {
    console.error("postEntry error:", err);
    return res.status(500).json({ error: "server error" });
  }
};

// PUT /api/entries/:id
export const updateEntry = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "invalid entry id" });
    }

    const entry = await findEntryById(id);

    if (!entry) {
      return res.status(404).json({ error: "entry not found" });
    }

    if (entry.user_id !== req.user.user_id) {
      return res.status(403).json({ error: "not allowed" });
    }

    const result = await updateEntryById(id, req.body);

    return res.json({
      message: "entry updated",
      ...result
    });
  } catch (err) {
    console.error("updateEntry error:", err);
    return res.status(500).json({ error: "server error" });
  }
};

// DELETE /api/entries/:id
export const deleteEntry = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: "invalid entry id" });
    }

    const entry = await findEntryById(id);

    if (!entry) {
      return res.status(404).json({ error: "entry not found" });
    }

    if (entry.user_id !== req.user.user_id) {
      return res.status(403).json({ error: "not allowed" });
    }

    await deleteEntryById(id);

    return res.json({ message: "entry deleted" });
  } catch (err) {
    console.error("deleteEntry error:", err);
    return res.status(500).json({ error: "server error" });
  }
};
