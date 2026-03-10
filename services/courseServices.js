const courses = require("../models/courseModels");

const getCourses = () => {
    return courses;
};

const addCourse = (course) => {
    courses.push(course);
    return course;
};

module.exports = {
    getCourses,
    addCourse
};