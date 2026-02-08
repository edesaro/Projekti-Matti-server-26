import promisePool from '../utils/database.js';

/*
  Hakee käyttäjän käyttäjätunnuksella.
  Käytetään kirjautumisessa (login).
*/
const findUserByUsername = async (username) => {
  const sql = 'SELECT * FROM Users WHERE username = ?';
  const [rows] = await promisePool.execute(sql, [username]);
  return rows[0];
};

/*
  Hakee kaikki käyttäjät.
  Ei palauta salasanoja.
*/
const getAllUsers = async () => {
  const sql = 'SELECT user_id, username, email, user_level FROM Users';
  const [rows] = await promisePool.execute(sql);
  return rows;
};

/*
  Hakee yhden käyttäjän id:n perusteella.
  Ei palauta salasanaa.
*/
const getUserById = async (id) => {
  const sql = 'SELECT user_id, username, email, user_level FROM Users WHERE user_id = ?';
  const [rows] = await promisePool.execute(sql, [id]);
  return rows[0];
};

/*
  Luo uuden käyttäjän tietokantaan.
  Palauttaa uuden käyttäjän id:n.
*/
const createUser = async (user) => {
  const { username, password, email } = user;
  const sql = 'INSERT INTO Users (username, password, email) VALUES (?, ?, ?)';
  const [result] = await promisePool.execute(sql, [username, password, email]);
  return result.insertId;
};

/*
  Päivittää käyttäjän tiedot id:n perusteella.
*/
const updateUser = async (id, data) => {
  const { username, email, user_level } = data;
  const sql = `
    UPDATE Users 
    SET username = ?, email = ?, user_level = ?
    WHERE user_id = ?
  `;
  await promisePool.execute(sql, [username, email, user_level, id]);
};

/*
  Poistaa käyttäjän id:n perusteella.
*/
const deleteUser = async (id) => {
  const sql = 'DELETE FROM Users WHERE user_id = ?';
  await promisePool.execute(sql, [id]);
};

/*
  Exportataan kaikki funktiot controllerin käyttöön.
*/
export {
  findUserByUsername,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
