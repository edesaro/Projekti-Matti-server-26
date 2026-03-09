import jwt from "jsonwebtoken";
// Middleware, joka tarkistaa JWT-tokenin ja lisää käyttäjätiedot requestiin
export const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Ei headeria → ei lupaa
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "token missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Tarkista token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Lisää käyttäjä requestiin
    req.user = decoded;

    next();
  } catch (err) {
    return res.status(403).json({ error: "invalid token" });
  }
};
