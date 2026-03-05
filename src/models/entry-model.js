import promisePool from "../utils/database.js";

// Hakee kaikki käyttäjän entryt
export const listAllEntries = async (user_id) => {
  try {
    const [rows] = await promisePool.execute(
      "SELECT * FROM Entries WHERE user_id = ? ORDER BY entry_date DESC",
      [user_id]
    );
    return rows;
  } catch (err) {
    return { error: err.message };
  }
};

// Hakee yhden entryn id:n perusteella
export const findEntryById = async (id) => {
  try {
    const [rows] = await promisePool.execute(
      "SELECT * FROM Entries WHERE entry_id = ?",
      [id]
    );
    return rows[0];
  } catch (err) {
    return null;
  }
};

// Lisää uuden entryn
export const addEntry = async (entry) => {
  try {
    const { user_id, entry_date, mood, weight, sleep_hours, notes } = entry;

    const sql = `
      INSERT INTO Entries (user_id, entry_date, mood, weight, sleep_hours, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const [result] = await promisePool.execute(sql, [
      user_id,
      entry_date,
      mood,
      weight,
      sleep_hours,
      notes
    ]);

    return { entry_id: result.insertId };
  } catch (err) {
    return { error: err.message };
  }
};

// Päivittää entryn
export const updateEntryById = async (id, data) => {
  try {
    const { entry_date, mood, weight, sleep_hours, notes } = data;

    const sql = `
      UPDATE Entries
      SET entry_date = ?, mood = ?, weight = ?, sleep_hours = ?, notes = ?
      WHERE entry_id = ?
    `;

    await promisePool.execute(sql, [
      entry_date,
      mood,
      weight,
      sleep_hours,
      notes,
      id
    ]);

    return { entry_id: id };
  } catch (err) {
    return { error: err.message };
  }
};

// Poistaa entryn
export const deleteEntryById = async (id) => {
  try {
    await promisePool.execute(
      "DELETE FROM Entries WHERE entry_id = ?",
      [id]
    );
    return { entry_id: id };
  } catch (err) {
    return { error: err.message };
  }
};
