const express = require("express");
const app = express();

app.use(express.json()); // mahdollistaa JSON-bodyt

// Dummy data
let items = [
  { id: 1, name: "Item A" },
  { id: 2, name: "Item B" }
];

// READ – GET /api/items
app.get("/api/items", (req, res) => {
  res.status(200).json(items);
});

// CREATE – POST /api/items
app.post("/api/items", (req, res) => {
  const newItem = {
    id: items.length + 1,
    name: req.body.name || "Unnamed"
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// UPDATE – PUT /api/items/:id
app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: "400" });
  }

  item.name = req.body.name || item.name;
  res.status(200).json(item);
});

// DELETE – DELETE /api/items/:id
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex(i => i.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  items.splice(index, 1);
  res.status(204).send(); // No content
});

// 404 for all other routes
app.use((req, res) => {
  res.status(404).json({ error: "404" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
