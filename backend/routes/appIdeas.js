const express = require('express');
const router = express.Router();
const AppIdea = require('../models/AppIdea');

// GET all app ideas
router.get('/', async (req, res) => {
  try {
    const appIdeas = await AppIdea.find().sort({ createdAt: -1 });
    res.json(appIdeas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single app idea by ID
router.get('/:id', async (req, res) => {
  try {
    const appIdea = await AppIdea.findById(req.params.id);
    if (!appIdea) {
      return res.status(404).json({ error: 'App idea not found' });
    }
    res.json(appIdea);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new app idea
router.post('/', async (req, res) => {
  try {
    const appIdea = new AppIdea(req.body);
    const savedAppIdea = await appIdea.save();
    res.status(201).json(savedAppIdea);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update app idea
router.put('/:id', async (req, res) => {
  try {
    const updatedAppIdea = await AppIdea.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedAppIdea) {
      return res.status(404).json({ error: 'App idea not found' });
    }
    res.json(updatedAppIdea);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE app idea
router.delete('/:id', async (req, res) => {
  try {
    const deletedAppIdea = await AppIdea.findByIdAndDelete(req.params.id);
    if (!deletedAppIdea) {
      return res.status(404).json({ error: 'App idea not found' });
    }
    res.json({ message: 'App idea deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
