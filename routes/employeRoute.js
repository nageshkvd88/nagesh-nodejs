const express = require("express");
const router = express.Router();

const employController = require("../controllers/empController");


router.post('/add-emps', employController.crEmps)

router.get("/add-emps", (req, res) => {
  res.send("Add employee GET works!");
});

module.exports = router