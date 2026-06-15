const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    genre: {
      type: [String],
      required: true
    },

    rating: {
      type: Number,
      default: 0
    },

    releaseYear: {
      type: Number
    },

    posterUrl: {
      type: String
    },

    language: {
      type: String
    },

    cast: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);