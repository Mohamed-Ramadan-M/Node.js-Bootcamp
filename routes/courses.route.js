const { body } = require("express-validator")
const express = require('express')
const router = express.Router()

const coursesController = require("../controllers/courses.controller")
const { ValidationSchema } = require("../middlewares/validationSchema")

router.route('/')
    .get(coursesController.getAllCourses)
    .post(...ValidationSchema(), coursesController.createCourse)

router.route('/:courseId')
    .get(coursesController.getCourse)
    .patch(coursesController.updateCourse)
    .delete(coursesController.deleteCourse)

module.exports = router