const studentServices = require("../services/studentServices");

// GET student by ID
const getStudentById = (req, res) => {

    const id = parseInt(req.params.id);

    // Invalid ID check
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid student ID. ID must be a positive number"
        });
    }

    const student = studentServices.getStudentById(id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
};

const getStudents = (req, res) => {
    res.json(studentServices.getAllStudents());
};

const createStudent = (req, res) => {

    const { id, name, dob, college } = req.body;

    if (!id || !name || !dob || !college) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const student = studentServices.addStudent(req.body);

    res.json({
        message: "Student created successfully",
        student
    });
};

module.exports = {
    getStudents,
    createStudent,
    getStudentById
};