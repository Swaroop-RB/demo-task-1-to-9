const studentServices = require("../services/studentServices");

const getStudents = (req, res) => {
    const data = studentServices.getAllStudents();
    res.json(data);
};

const createStudent = (req, res) => {
    const student = studentServices.addStudent(req.body);
    res.json({
        message: "Student added successfully",
        student
    });
};

module.exports = {
    getStudents,
    createStudent
};