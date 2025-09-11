const StudentInfo  = require("../models/Student");

 const createStudentinfo = async (req, resp)=>{
    try{
          const {id, studentname, fname, email, phone, rollnumber, dob, semester, branch } = req.body;

        const studentdata = new StudentInfo({ id, studentname, fname, email, phone, rollnumber, dob, semester, branch})
        await studentdata.save()

        resp.status(201).json(studentdata);

    }
    catch(error){
        console.error("Error creating student:", error);
            if (error.code === 11000) {
            const field = Object.keys(error.keyValue)[0]; // e.g. 'email' or 'phone'
            return resp.status(400).json({
            message: `Duplicate value for field: ${field} (${error.keyValue[field]}). Please use a different ${field}.`,
            });
            }
       resp.status(500).json({ message: "Server Error" });
    }

 };


 const getStudentsData = async(req, res)=>{
    try{
        const student = await StudentInfo.find()
        res.status(200).json(student)
    }catch(error){
        console.error("Error fetching students:", error);
        res.status(500).json({ message: "Server Error" });
    }
 }

 const getSingleStudentData = async(req, res)=>{
    try{
        const student = await StudentInfo.findById(req.params.id);

        if(!student){
            return res.status(404).json({ message: "Student Not Found" });
        }
        res.status(200).json(student)
    }
    catch(error){
        console.error("Error fetching student:", error);
        res.status(500).json({ message: "Server Error" });
    }
 }

 const updateStudentData = async(req, res)=>{
    try{
          const {id, studentname, fname, email, phone, rollnumber, dob, semester, branch } = req.body;

          const mystudent = await StudentInfo.findByIdAndUpdate(
            req.params.id,
            {studentname, fname, phone, rollnumber, dob, semester},
          )
          if(!mystudent){
            return res.status(404).json({ message: "Student Not Found" });
          }
          res.status(200).json(mystudent)
    }
    catch(error){
        console.error("Error updating student:", error);
        res.status(500).json({ message: "Server Error" });
    }
}

const deleteStudentRecord = async(req, resp)=>{
    try{
        const deleteStudent = await StudentInfo.findByIdAndDelete(req.params.id)
            if (!deleteStudent) {
            return resp.status(404).json({ message: "Student not found" });
            }
        resp.status(204).send()
    }
    catch(error){
        console.error("Error updating student:", error);
        resp.status(500).json({ message: "Server Error" });
    }
}

 module.exports = {createStudentinfo, getStudentsData, getSingleStudentData, updateStudentData, deleteStudentRecord};
