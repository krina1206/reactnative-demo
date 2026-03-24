const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const Designer = require('./models/Designer');
const { Op } = require('sequelize');

const app = express();
app.use(cors());
app.use(express.json());

// API route to get designers with filtering
app.get('/api/designers', async (req, res) => {
  try {
    const { location, specialization } = req.query;
    let whereClause = {};

    if (location) {
      whereClause.location = { [Op.iLike]: `%${location}%` };
    }
    if (specialization) {
      whereClause.specialization = { [Op.iLike]: `%${specialization}%` };
    }

    const designers = await Designer.findAll({ where: whereClause });
    res.json(designers);
  } catch (error) {
    console.error('Error fetching designers:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Route to add a designer
app.post('/api/designers', async (req, res) => {
  try {
    const { name, location, specialization, rating } = req.body;
    const designer = await Designer.create({ name, location, specialization, rating });
    res.status(201).json(designer);
  } catch (error) {
    res.status(400).json({ error: 'Bad request' });
  }
});

// Update a designer
app.put('/api/designers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, specialization, rating } = req.body;
    const designer = await Designer.findByPk(id);
    if (!designer) {
      return res.status(404).json({ error: 'Designer not found' });
    }
    await designer.update({ name, location, specialization, rating });
    res.json(designer);
  } catch (error) {
    res.status(400).json({ error: 'Bad request' });
  }
});

// Delete a designer
app.delete('/api/designers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const designer = await Designer.findByPk(id);
    if (!designer) {
      return res.status(404).json({ error: 'Designer not found' });
    }
    await designer.destroy();
    res.json({ message: 'Designer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;

// Sync database and start server
sequelize.sync({ alter: true }).then(() => {
  console.log('Database synced');
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Sync error:', err);
});
