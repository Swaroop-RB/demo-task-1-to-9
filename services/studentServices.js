const students = require("../models/studentModels");

const getAllStudents = () => {
    return students;
};

const addStudent = (student) => {
    students.push(student);
    return student;
};

module.exports = {
    getAllStudents,
    addStudent
};