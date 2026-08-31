
const express = require('express');
const app = express();
const port = 3000;
app.use(express.json())

const coursesRouter = require("./routes/courses.route")

app.use("/api/courses" , coursesRouter )

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
}); 

