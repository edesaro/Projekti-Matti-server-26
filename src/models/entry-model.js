import promisePool from "../utils/database.js";

// Hae kaikki käyttäjän merkinnät
export const listAllEntries = async (user_id) => {
  const [rows] = await promisePool.execute(
    "SELECT * FROM entries WHERE user_id = ? ORDER BY entry_date DESC",
    [user_id]
  );
  return rows;
};

// Hae yksi merkintä ID:n perusteella
export const findEntryById = async (id) => {
  const [rows] = await promisePool.execute(
    "SELECT * FROM entries WHERE entry_id = ?",
    [id]
  );
  return rows[0];
};

// Lisää uusi merkintä
export const addEntry = async (entry) => {
  const { user_id, entry_date, mood, weight, sleep_hours, notes } = entry;

  const sql = `
    INSERT INTO entries (user_id, entry_date, mood, weight, sleep_hours, notes)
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
};

// Päivitä merkintä
export const updateEntryById = async (id, data) => {
  const { entry_date, mood, weight, sleep_hours, notes } = data;

  const sql = `
    UPDATE entries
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
};

// Poista merkintä
export const deleteEntryById = async (id) => {
  await promisePool.execute(
    "DELETE FROM entries WHERE entry_id = ?",
    [id]
  );
  return { entry_id: id };
};
