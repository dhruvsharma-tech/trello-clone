let express = require('express');
let {
  createList,
  updateList,
  deleteList
} = require('../controllers/List.controller.js');

const router = express.Router();

// Create new list
router.post('/', createList);

// Update list
router.put('/:id', updateList);

// Delete list
router.delete('/:id', deleteList);

module.exports = router;