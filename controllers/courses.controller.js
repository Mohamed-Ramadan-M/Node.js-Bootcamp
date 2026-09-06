const { validationResult } = require("express-validator");
const Course = require("../models/course.model")
const httpStatusText = require("../utils/httpStatusText")
const asyncHandler = require("../middlewares/asyncHandlerMiddleware")

const getAllCourses = asyncHandler(async (req, res) => {
        const query = req.query
        const limit = parseInt(query.limit) || 10
        const page = parseInt(query.page) || 1
        const skip = (page - 1) * limit

        const courses = await Course.find({} , {__v: 0}).limit(limit).skip(skip)

        res.json({status: httpStatusText.SUCCESS, data: {courses}})
})

const getCourse = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.courseId)
    if (!course) {
        return res.status(404).json({status: httpStatusText.FAIL, data: "course not found"})
    }
    res.json({status: httpStatusText.SUCCESS, data: {course}})
})


const createCourse = async (req, res) => {
    const body = req.body
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json({status: httpStatusText.FAIL, data: errors.array()})
    }
    const newCourse = new Course(body)
    await newCourse.save();
    res.status(201).json({status: httpStatusText.SUCCESS, data: {course: [newCourse]}})
}

const updateCourse = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const updatedCourse = await Course.updateOne({ _id: courseId }, { $set: { ...req.body } })

        if (updatedCourse.matchedCount === 0) {
            return res.status(404).json({status: httpStatusText.FAIL, data: "course not found"})
        }

        res.status(200).json({status: httpStatusText.SUCCESS, data: {courses: [updatedCourse]}});
    } catch (e) {
        return res.status(400).json({status: httpStatusText.ERROR, data:null , massage: e , code: 400})
    }
}

const deleteCourse = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const result = await Course.deleteOne({ _id: courseId })

        if (result.deletedCount === 0) {
            return res.status(404).json({status: httpStatusText.FAIL, data: "course not found"})
        }

        res.status(200).json({status: httpStatusText.SUCCESS, data: null});
    } catch (e) {
        return res.status(400).json({status: httpStatusText.ERROR, data:null , massage: e , code: 400})
    }
}

module.exports = {
    getAllCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse
}
