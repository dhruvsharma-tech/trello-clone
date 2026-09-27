let express = require("express");
let {
  getAllBoards,
  getBoardById,
  createBoard,
  updateBoard,
  deleteBoard
} = require("../controllers/Board.controller.js");

const router = express.Router();

// Get all boards
router.get('/', getAllBoards);

// Create new board
router.post('/', createBoard);

// Get single board with all lists and cards
router.get('/:id', getBoardById);

// Update board
router.put('/:id', updateBoard);

// Delete board
router.delete('/:id', deleteBoard);

module.exports = router;