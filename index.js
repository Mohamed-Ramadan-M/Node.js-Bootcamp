
const express = require('express');
const app = express();
const port = 3000;
app.use(express.json())

const mongoose = require("mongoose")

// const {MongoClient} = require("mongodb")

// const url = "mongodb+srv://mohamedramadansaif1122:nodejs_123@nodejs-bootcamp.gkd0p3h.mongodb.net/?appName=Nodejs-bootcamp"
const url = "mongodb+srv://mohamedramadansaif1122:nodejs_123@nodejs-bootcamp.gkd0p3h.mongodb.net/codezone?appName=Nodejs-bootcamp"

mongoose.connect(url).then(() => {
    console.log("DB connected successfully")
})

// const client = new MongoClient(url)

// const dbname = "codezone"
// const main = async () =>{
//     //connect to DB
//     await client.connect
//     console.log('Connected successfully to server');
//     //choose DB to interact with
//     const db = client.db(dbname)

//     //choose collection to interact with
//     const collection = db.collection("courses")

//     //inset one value into a collection
//     await collection.insertOne({
//         courseName:"Data structure",
//         price : 3648
//     })

//     //retrieve all data in a collection 
//     const data = await collection.find().toArray()

//     console.log("Data", data)
// }

// main();
const coursesRouter = require("./routes/courses.route")

app.use("/api/courses", coursesRouter)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

