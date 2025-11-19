const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);

  const exist = await User.findOne({ email });
  if (exist) return res.json({ message: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ email, password: hashed });

  await user.save();

  res.json({ message: "Signup successful", data: { email: email, password: password } });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  console.log("Login attempt with:", email);
  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "Email not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ message: "Wrong password" });

  const token = jwt.sign({ userId: user._id }, "secret-key");

  res.json({ message: "Login successful", token });
});

module.exports = router;
