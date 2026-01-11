const router = require("express").Router();
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");

// get profile
router.get("/", auth, async (req, res) => {
  const user = await User.findById(req.user).select("-password");
  res.json(user);
});

// update profile
router.put("/", auth, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user, req.body, { new: true });
  res.json(user);
});

module.exports = router;
