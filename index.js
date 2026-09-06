require('dotenv').config()
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const httpStatusText = require("./utils/httpStatusText")
app.use(express.json())

const mongoose = require("mongoose")

const url = process.env.DB_URL

mongoose.connect(url).then(() => {
    console.log("Connected to MongoDB")
})

const coursesRouter = require("./routes/courses.route")

app.use("/api/courses", coursesRouter)


//global middelware for handling all routes that are not found and return 404 error
app.all("*", (req, res) => {
    return res.status(404).json({status: httpStatusText.FAIL, data: "this resource not found"})
})


//global middleware for handling all errors and return 500 error
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({status: httpStatusText.ERROR, data: "internal server error"});
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
})
