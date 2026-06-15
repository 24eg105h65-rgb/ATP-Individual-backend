const express = require("express");

const {
  getYoursMovies,
  getSuggestedMovies,
} = require("../controllers/recommendationController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/yours", protect, getYoursMovies);
router.get("/suggestions", protect, getSuggestedMovies);

module.exports = router;