const { validationResult } = require("express-validator");
const Course = require("../models/course.model")

const getAllCourses =async (req, res) => {
    const courses = await Course.find()
    res.json(courses)   
}


const getCourse = async (req, res) => {
    try{
        const course = await Course.findById(req.params.courseId)
        if (!course) {
            return res.status(404).json({ msg: "course not found " })
        }
        res.send(course)

    }catch(err){
        return res.status(400).json({ msg: " invalid object ID " })
    }
}


const createCourse = async (req, res) => {
    const body = req.body
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json(errors)
    }
    const newCourse = new Course(body)
    
    await newCourse.save();

    res.status(201).json(newCourse)
}


const updateCourse = async (req, res) => {
    try{
        const courseId = req.params.courseId;
        const updatedCourse = await Course.updateOne({_id : courseId }, {$set : {...req.body}})
        res.status(200).json(updatedCourse);
    }catch(e){
        return res.status(400).json({ Error : e })
    }


}


const deleteCourse = async (req, res) => {
    try{
        const courseId = req.params.courseId;
        const updatedCourse = await Course.deleteOne({_id : courseId })
        res.status(200).json(updatedCourse);
    }catch(e){
        return res.status(400).json({ Error : e })
    }
    }



module.exports = {
    getAllCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse
}
