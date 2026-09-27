const Board = require('../models/Board.model.js');
const List = require('../models/List.model.js');
const Card = require('../models/card.model.js');

// Get all boards with populated lists
const getAllBoards = async (req, res) => {
  try {
    const boards = await Board.find().populate('lists');
    res.json(boards);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single board with all lists and cards populated
const getBoardById = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id).populate({
      path: 'lists',
      populate: {
        path: 'cards'
      }
    });

    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }

    res.json(board);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new board
const createBoard = async (req, res) => {
  try {
    const { name, description, color } = req.body;

    // Validation
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ error: 'Board name is required' });
    }

    const board = await Board.create({
      name: name.trim(),
      description: description ? description.trim() : '',
      color: color || '#0079BF'
    });

    res.status(201).json(board);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update board
const updateBoard = async (req, res) => {
  try {
    const { name, description, color } = req.body;

    const board = await Board.findByIdAndUpdate(
      req.params.id,
      {
        ...(name && { name: name.trim() }),
        ...(description !== undefined && { description: description.trim() }),
        ...(color && { color })
      },
      { new: true, runValidators: true }
    );

    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }

    res.json(board);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete board with all its lists and cards (cascade delete)
const deleteBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);

    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }

    // Delete all cards in all lists of this board
    await Card.deleteMany({ boardId: req.params.id });

    // Delete all lists in this board
    await List.deleteMany({ boardId: req.params.id });

    // Delete the board
    await Board.findByIdAndDelete(req.params.id);

    res.json({ message: 'Board deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAllBoards, getBoardById, createBoard, updateBoard, deleteBoard };