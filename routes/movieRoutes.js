const express = require("express");
const {
  getMovies,
  getSingleMovie,
  addMovie,
  updateMovie,
  deleteMovie
} = require("../controllers/movieController");

const { adminProtect } = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/", getMovies);
router.get("/:id", getSingleMovie);
router.post("/", adminProtect, addMovie);
router.put("/:id", adminProtect, updateMovie);
router.delete("/:id", adminProtect, deleteMovie);

module.exports = router;