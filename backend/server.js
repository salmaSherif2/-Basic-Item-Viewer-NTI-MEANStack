const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Item = require('./models/Item');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/meanDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Hardcoded data (insert once)
const seedItems = async () => {
  const count = await Item.countDocuments();
  if (count === 0) {
    await Item.insertMany([
      { name: 'Item One' },
      { name: 'Item Two' },
      { name: 'Item Three' }
    ]);
  }
};
seedItems();

// API endpoint
app.get('/api/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
