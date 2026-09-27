const mongoose = require('mongoose');

const listSchema = new mongoose.Schema(
  {
    boardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Board',
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100
    },
    position: {
      type: Number,
      default: 0
    },
    cards: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Card'
      }
    ]
  },
  { timestamps: true }
);

// Index for fast queries: Get lists by board in order
listSchema.index({ boardId: 1, position: 1 });

module.exports = mongoose.model('List', listSchema);