const List = require('../models/List.model.js');
const Board = require('../models/Board.model.js');
const Card = require('../models/card.model.js');

// Create new list
const createList = async (req, res) => {
  try {
    const { boardId, name } = req.body;

    // Validation
    if (!boardId || !name || name.trim().length === 0) {
      return res.status(400).json({ error: 'Board ID and list name are required' });
    }

    // Check if board exists
    const board = await Board.findById(boardId);
    if (!board) {
      return res.status(404).json({ error: 'Board not found' });
    }

    // Get max position for this board
    const maxPositionList = await List.findOne({ boardId })
      .sort({ position: -1 })
      .select('position');

    const nextPosition = (maxPositionList?.position ?? -1) + 1;

    // Create list
    const list = await List.create({
      boardId,
      name: name.trim(),
      position: nextPosition
    });

    // Add list to board
    board.lists.push(list._id);
    await board.save();

    res.status(201).json(list);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update list
const updateList = async (req, res) => {
  try {
    const { name, position } = req.body;

    const list = await List.findByIdAndUpdate(
      req.params.id,
      {
        ...(name && { name: name.trim() }),
        ...(position !== undefined && { position })
      },
      { new: true, runValidators: true }
    );

    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    res.json(list);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete list with all its cards (cascade delete)
const deleteList = async (req, res) => {
  try {
    const list = await List.findById(req.params.id);

    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }

    const boardId = list.boardId;

    // Delete all cards in this list
    await Card.deleteMany({ listId: req.params.id });

    // Remove list from board
    await Board.findByIdAndUpdate(boardId, {
      $pull: { lists: req.params.id }
    });

    // Delete the list
    await List.findByIdAndDelete(req.params.id);

    res.json({ message: 'List deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createList, updateList, deleteList };