const Movie = require("../models/Movie");
const User = require("../models/User");

const getYoursMovies = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const movies = await Movie.find({
      genre: { $in: user.selectedGenres },
    });

    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch your movies" });
  }
};

const getSuggestedMovies = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const movies = await Movie.find({
      genre: { $nin: user.selectedGenres },
    }).sort({ rating: -1 });

    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch suggestions" });
  }
};

module.exports = {
  getYoursMovies,
  getSuggestedMovies,
};