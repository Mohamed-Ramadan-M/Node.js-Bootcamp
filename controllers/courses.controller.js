const { validationResult } = require("express-validator");
let {courses} = require("../Data/courses")

const getAllCourses =(req, res) => {
    res.json(courses)
}
const getCourse = (req, res) => {
    const courseId = +req.params.courseId;
    const course = courses.find((course) => course.id === courseId)
    if (!course) {
        return res.status(404).json({ msg: "course not found " })
    }
    res.send(course)
}
const createCourse = (req, res) => {
    const body = req.body
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json(errors)
    }
    const course = { id: courses.length + 1, ...req.body }
    courses.push(course)
    res.status(201).json(course)
}
const updateCourse = (req, res) => {
    const courseId = +req.params.courseId;
    let course = courses.find((course) => course.id === courseId)
    if (!course) {
        return res.status(404).json({ msg: "course not found " })
    }
    course = { ...course, ...req.body }

    res.status(200).json(course)
}
const deleteCourse =  (req, res) => {
    const courseId = +req.params.courseId;
    courses = courses.filter((course) => course.id !== courseId)
    res.json(courses)
}

module.exports = {
    getAllCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse
}
// const { validationResult } = require("express-validator");
// let { courses } = require("../Data/courses");

// const getAllCourses = (req, res) => {
//     res.json(courses);
// };

// const getCourse = (req, res) => {
//     const courseId = +req.params.courseId;
//     const course = courses.find((course) => course.id === courseId);
//     if (!course) {
//         return res.status(404).json({ msg: "course not found" });
//     }
//     res.json(course);
// };

// const createCourse = (req, res) => {
//     const errors = validationResult(req);

//     if (!errors.isEmpty()) {
//         return res.status(400).json({ status: "fail", errors: errors.array() });
//     }
//     // Generate an ID based on the highest existing ID to avoid collisions
//     const maxId = courses.reduce((max, c) => (c.id > max ? c.id : max), 0);
//     const course = { id: maxId + 1, ...req.body };
    
//     courses.push(course);
//     res.status(201).json(course);
// };

// const updateCourse = (req, res) => {
//     const courseId = +req.params.courseId;
//     const courseIndex = courses.findIndex((course) => course.id === courseId);
    
//     if (courseIndex === -1) {
//         return res.status(404).json({ msg: "course not found" });
//     }

//     // Mutate the object inside the array
//     courses[courseIndex] = { ...courses[courseIndex], ...req.body };

//     res.status(200).json(courses[courseIndex]);
// };

// const deleteCourse = (req, res) => {
//     const courseId = +req.params.courseId;
//     const courseIndex = courses.findIndex((course) => course.id === courseId);
    
//     if (courseIndex === -1) {
//         return res.status(404).json({ msg: "course not found" });
//     }

//     // Mutate the existing array instead of reassigning the variable
//     courses.splice(courseIndex, 1);
    
//     res.status(200).json({ msg: "Course deleted successfully", courses });
// };

// module.exports = {
//     getAllCourses,
//     getCourse,
//     createCourse,
//     updateCourse,
//     deleteCourse
// };