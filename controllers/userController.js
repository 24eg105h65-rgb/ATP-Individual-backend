const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id, role = "user") => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      selectedGenres: user.selectedGenres,
      token: generateToken(user._id, "user"),
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      selectedGenres: user.selectedGenres,
      token: generateToken(user._id, "user"),
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};

const getProfile = async (req, res) => {
  res.json(req.user);
};

const saveGenres = async (req, res) => {
  try {
    const { selectedGenres } = req.body;

    const user = await User.findById(req.user._id);

    user.selectedGenres = selectedGenres;
    await user.save();

    res.json({
      message: "Genres saved successfully",
      selectedGenres: user.selectedGenres,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to save genres" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, selectedGenres } = req.body;

    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (selectedGenres) user.selectedGenres = selectedGenres;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        selectedGenres: user.selectedGenres,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Profile update failed" });
  }
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: "All password fields are required" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "New password and confirm password do not match" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters" });
    }

    const user = await User.findById(req.user._id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Password change failed" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  saveGenres,
  updateProfile,
  changePassword,
};