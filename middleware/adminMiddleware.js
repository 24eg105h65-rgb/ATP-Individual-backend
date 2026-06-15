const jwt = require("jsonwebtoken");

const adminProtect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Admin token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Only admin allowed" });
    }

    req.admin = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Admin authorization failed" });
  }
};

module.exports = { adminProtect };