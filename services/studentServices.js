const students = require("../models/studentModels");

const getAllStudents = () => {
    return students;
};

const getStudentById = (id) => {
    return students.find(student => student.id === id);
};

const addStudent = (student) => {
    students.push(student);
    return student;
};

module.exports = {
    getAllStudents,
    getStudentById,
    addStudent
};