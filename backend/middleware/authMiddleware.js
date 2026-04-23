// ─────────────────────────────────────────────
// middleware/authMiddleware.js  –  JWT Auth Guard
// ─────────────────────────────────────────────
// This middleware protects routes that require a logged-in user.
// It checks the request for a valid JWT token before allowing access.

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // JWT tokens are sent in the "Authorization" header as:
  // Authorization: Bearer <token>
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract the token part after "Bearer "
      token = req.headers.authorization.split(" ")[1];

      // Verify the token using our secret key
      // If the token is invalid or expired, this will throw an error
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the logged-in user's data to the request object
      // We exclude the password field for security
      req.user = await User.findById(decoded.id).select("-password");

      // Move on to the actual route handler
      next();
    } catch (error) {
      // Token is invalid or expired
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  // If no token was found in the header at all
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

module.exports = { protect };
