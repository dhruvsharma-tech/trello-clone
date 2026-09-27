const express = require('express');
const {
  createCard,
  getCardById,
  updateCard,
  deleteCard
} = require('../controllers/card.controller.js');

const router = express.Router();

// Create new card
router.post('/', createCard);

// Get card details
router.get('/:id', getCardById);

// Update card
router.put('/:id', updateCard);

// Delete card
router.delete('/:id', deleteCard);

module.exports = router;