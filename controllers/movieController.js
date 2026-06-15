const Movie = require("../models/Movie");

const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch movies" });
  }
};

const getSingleMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch movie" });
  }
};

const addMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      genre,
      rating,
      releaseYear,
      posterUrl,
      language,
      cast,
    } = req.body;

    const movie = await Movie.create({
      title,
      description,
      genre: Array.isArray(genre)
        ? genre
        : genre.split(",").map((g) => g.trim()),
      rating,
      releaseYear,
      posterUrl,
      language,
      cast: cast
        ? Array.isArray(cast)
          ? cast
          : cast.split(",").map((c) => c.trim())
        : [],
    });

    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: "Failed to add movie" });
  }
};

const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const {
      title,
      description,
      genre,
      rating,
      releaseYear,
      posterUrl,
      language,
      cast,
    } = req.body;

    const updatedData = {
      title,
      description,
      rating,
      releaseYear,
      posterUrl,
      language,
    };

    if (genre) {
      updatedData.genre = Array.isArray(genre)
        ? genre
        : genre.split(",").map((g) => g.trim());
    }

    if (cast) {
      updatedData.cast = Array.isArray(cast)
        ? cast
        : cast.split(",").map((c) => c.trim());
    }

    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(updatedMovie);
  } catch (error) {
    res.status(500).json({ message: "Failed to update movie" });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    await Movie.findByIdAndDelete(req.params.id);

    res.json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete movie" });
  }
};

module.exports = {
  getMovies,
  getSingleMovie,
  addMovie,
  updateMovie,
  deleteMovie,
};