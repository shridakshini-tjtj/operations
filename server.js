require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// Item Schema & Model
const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true }
);

const Item = mongoose.model('Item', itemSchema);

// Home route
app.get('/', (req, res) => {
  res.send('Express CRUD server with MongoDB is running!');
});

// READ (GET all items)
app.get('/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ single item by ID (GET)
app.get('/items/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: 'Invalid item ID' });
  }
});

// CREATE (POST new item)
app.post('/items', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Name is required' });
    }
    const newItem = await Item.create({ name: name.trim() });
    res.status(201).json({ message: 'Item created', data: newItem });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE (PUT existing item by ID)
app.put('/items/:id', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Name is required' });
    }
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name: name.trim() },
      { new: true, runValidators: true }
    );
    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item updated', data: updatedItem });
  } catch (err) {
    res.status(400).json({ message: 'Invalid item ID' });
  }
});

// DELETE item by ID
app.delete('/items/:id', async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted', data: deletedItem });
  } catch (err) {
    res.status(400).json({ message: 'Invalid item ID' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});