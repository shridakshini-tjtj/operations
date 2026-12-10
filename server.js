const express = require('express');
const app = express();
const PORT = 3000;

// JSON request body-a read panna ithu mukkiyam
app.use(express.json());

// Sample in-memory data (temporary storage)
let items = [
  { id: 1, name: 'Notebook' },
  { id: 2, name: 'Pen' }
];

// Home route
app.get('/', (req, res) => {
  res.send('Express CRUD server is running!');
});

// READ (GET all items)
app.get('/items', (req, res) => {
  res.json(items);
});

// READ single item by ID (GET)
app.get('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id, 10));
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  res.json(item);
});

// CREATE (POST new item)
app.post('/items', (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Name is required' });
  }
  const newItem = {
    id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
    name
  };
  items.push(newItem);
  res.status(201).json({ message: 'Item created', data: newItem });
});

// UPDATE (PUT existing item by ID)
app.put('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id, 10));
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Name is required' });
  }
  item.name = name;
  res.json({ message: 'Item updated', data: item });
});

// DELETE item by ID
app.delete('/items/:id', (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id, 10));
  if (index === -1) {
    return res.status(404).json({ message: 'Item not found' });
  }
  const deletedItem = items.splice(index, 1);
  res.json({ message: 'Item deleted', data: deletedItem[0] });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});