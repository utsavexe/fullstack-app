const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

// create
router.post("/", auth, async (req, res) => {
  const task = await Task.create({ user: req.user, title: req.body.title });
  res.json(task);
});

// get all
router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
});

// delete
router.delete("/:id", auth, async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user });
  res.json({ msg: "Deleted" });
});

module.exports = router;
