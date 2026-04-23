const express = require("express");
const Item = require("../models/Item");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// ADD ITEM
router.post("/items", auth, async (req, res) => {
  const item = new Item({ ...req.body, user: req.user });
  await item.save();
  res.json(item);
});

// GET ALL ITEMS
router.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// GET BY ID
router.get("/items/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
});

// UPDATE ITEM
router.put("/items/:id", auth, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user)
    return res.status(401).json({ msg: "Unauthorized" });

  Object.assign(item, req.body);
  await item.save();

  res.json(item);
});

// DELETE ITEM
router.delete("/items/:id", auth, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user)
    return res.status(401).json({ msg: "Unauthorized" });

  await item.deleteOne();
  res.json({ msg: "Deleted" });
});

// SEARCH
router.get("/items/search", async (req, res) => {
  const { name } = req.query;

  const items = await Item.find({
    itemName: { $regex: name, $options: "i" }
  });

  res.json(items);
});

module.exports = router;