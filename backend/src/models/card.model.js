const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema(
  {
    listId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'List',
      required: true
    },
    boardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Board',
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 200
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: ''
    },
    position: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

// Indexes for fast queries
cardSchema.index({ listId: 1, position: 1 });
cardSchema.index({ boardId: 1 });

module.exports = mongoose.model('Card', cardSchema);