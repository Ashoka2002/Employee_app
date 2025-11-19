const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");
const auth = require("../middleware/authMiddleware");

router.post("/add", auth, async (req, res) => {
  const { name, email, position, salary } = req.body;

  const emp = new Employee({
    name,
    salary,
    email,
    position,
    createdBy: req.user,
  });

  await emp.save();

  res.json({ message: "Employee added successfully" });
});

router.get("/list", auth, async (req, res) => {
  const employees = await Employee.find({ createdBy: req.user });
  res.json(employees);
});

router.delete("/delete/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;

    // Only delete employees created by this user
    const deleted = await Employee.findOneAndDelete({
      _id: id,
      createdBy: req.user,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error while deleting employee" });
  }
});

module.exports = router;
