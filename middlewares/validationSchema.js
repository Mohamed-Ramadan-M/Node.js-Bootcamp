const { body } = require("express-validator")


const ValidationSchema = () => {
    return [
        body("courseName")
            .notEmpty()
            .withMessage("course title is not valid ")
            .isLength({ min: 2 })
            .withMessage("course title should be at least 2 character"),
        body("price")
            .notEmpty()
            .withMessage("the price is not valid ")
    ]
}

module.exports = {ValidationSchema}