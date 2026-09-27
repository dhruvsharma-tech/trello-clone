const mongoose = require('mongoose');

const boardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    },
    color: {
      type: String,
      default: '#0079BF',
      match: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/
    },
    lists: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'List'
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Board', boardSchema);