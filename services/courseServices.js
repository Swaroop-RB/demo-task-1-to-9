const courses = require("../models/courseModels");

const getCourses = () => {
    return courses;
};

const getCourseById = (id) => {
    return courses.find(course => course.id === id);
};

module.exports = {
    getCourses,
    getCourseById
};