const courseService = require("../services/courseServices");

const getCourseById = (req, res) => {

    const id = parseInt(req.params.id);

    if (isNaN(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid course ID"
        });
    }

    const course = courseServices.getCourseById(id);

    if (!course) {
        return res.status(404).json({
            message: "Course not available"
        });
    }

    res.json(course);
};

const getCourses = (req, res) => {
    res.json(courseService.getCourses());
};

module.exports = {
    getCourses,
    getCourseById
};