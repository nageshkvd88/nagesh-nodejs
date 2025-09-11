const express = require('express')

const router = express.Router()

const stuController = require("../controllers/studentController")

router.post("/students", stuController.createStudentinfo)

router.get("/allstudents", stuController.getStudentsData);// u can check directly in browser http://localhost:5500/student/allstudents

router.get("/students/:id", stuController.getSingleStudentData);// u can check directly in browser http://localhost:5500/student/students/64a7f3f4e4b0c8b1f0d6c9e2

router.put("/update-student/:id", stuController.updateStudentData);

router.delete("/delete-student/:id", stuController.deleteStudentRecord);


module.exports = router