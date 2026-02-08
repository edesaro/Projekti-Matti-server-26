import { // Haketaan tietokannasta kaikki käyttäjät, yksittäinen käyttäjä id:llä, 
// luodaan uusi käyttäjä, etsitään käyttäjää username:llä, päivitetään käyttäjää id:llä ja poistetaan käyttäjä id:llä
  getAllUsers,
  getUserById,
  createUser,
  findUserByUsername,
  updateUser,
  deleteUser
} from '../models/user-model.js';

// GET /api/users
const getUsers = async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
};

// GET /api/users/:id
const getUserByIdController = async (req, res) => {
  const id = req.params.id;
  const user = await getUserById(id);

  if (!user) {
    return res.status(404).json({ error: 'user not found' });
  }

  res.json(user);
};

// POST /api/users postmanista POST-metodilla, body:ssä json data, jossa username, password ja email
const postUser = async (req, res) => {
  const newUser = req.body;

  if (!(newUser.username && newUser.password && newUser.email)) {
    return res.status(400).json({ error: 'required fields missing' });
  }

  const id = await createUser(newUser);
  res.status(201).json({ message: 'new user added', user_id: id });
};

// PUT /api/users/:id postmanista PUT-metodilla, id parametri url:ssä, body:ssä json data, jossa username, email ja user_level
const putUserById = async (req, res) => {
  const id = req.params.id;
  await updateUser(id, req.body);
  res.json({ message: 'user updated' });
};

// DELETE /api/users/:id postmanista DELETE-metodilla, id parametri url:ssä
const deleteUserById = async (req, res) => {
  const id = req.params.id;
  await deleteUser(id);
  res.json({ message: 'user deleted' });
};

// POST /api/login postmanista POST-metodilla, body:ssä json data, jossa username ja password
const postLogin = async (req, res) => {
  const { username, password } = req.body;
  const user = await findUserByUsername(username);

  if (user) { 
    if (user.password === password) {
      delete user.password;
      return res.json({ message: 'login ok', user });
    }
    return res.status(403).json({ error: 'invalid password' });
  }

  res.status(404).json({ error: 'user not found' });
};

export { // Viedään kaikki kontrollerit, jotka voidaan tuoda reittitiedostoon ja liittää reitteihin
  getUsers,
  getUserByIdController,
  postUser,
  putUserById,
  deleteUserById,
  postLogin
};
