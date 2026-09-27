const Card = require('../models/card.model.js');
const List = require('../models/List.model.js');

// Create new card
const createCard = async (req, res) => {
  try {
    const { listId, title, description } = req.body;

    // Validation
    if (!listId || !title || title.trim().length === 0) {
      return res.status(400).json({ error: 'List ID and card title are required' });
    }

    // Check if list exists
    const list = await List.findById(listId);
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    // Get max position for this list
    const maxPositionCard = await Card.findOne({ listId })
      .sort({ position: -1 })
      .select('position');

    const nextPosition = (maxPositionCard?.position ?? -1) + 1;

    // Create card
    const card = await Card.create({
      listId,
      boardId: list.boardId,
      title: title.trim(),
      description: description ? description.trim() : '',
      position: nextPosition
    });

    // Add card to list
    list.cards.push(card._id);
    await list.save();

    res.status(201).json(card);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get card details
const getCardById = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id)
      .populate('listId')
      .populate('boardId');

    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }

    res.json(card);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update card
const updateCard = async (req, res) => {
  try {
    const { title, description, position } = req.body;

    const card = await Card.findByIdAndUpdate(
      req.params.id,
      {
        ...(title && { title: title.trim() }),
        ...(description !== undefined && { description: description.trim() }),
        ...(position !== undefined && { position })
      },
      { new: true, runValidators: true }
    );

    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }

    res.json(card);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete card
const deleteCard = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);

    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }

    const listId = card.listId;

    // Remove card from list
    await List.findByIdAndUpdate(listId, {
      $pull: { cards: req.params.id }
    });

    // Delete the card
    await Card.findByIdAndDelete(req.params.id);

    res.json({ message: 'Card deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createCard, getCardById, updateCard, deleteCard };