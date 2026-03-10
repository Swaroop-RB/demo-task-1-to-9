const courseServices = require("../services/courseServices");

const getCourses = (req, res) => {
    res.json(courseServices.getCourses());
};

const createCourse = (req, res) => {
    res.json(courseServices.addCourse(req.body));
};

module.exports = {
    getCourses,
    createCourse
};