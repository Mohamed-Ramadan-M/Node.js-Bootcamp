const jwt = require("jsonwebtoken")

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['Authorization'] || req.headers['authorization']
    if (!authHeader)
        return res.status(401).json("token is required")
    const token = authHeader.split(" ")[1];

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY)
        console.log(decodedToken)
        req.currentUser = decodedToken
    } catch (error) {
        res.status(401).json("Invalid Token")
    }

    next()
}


module.exports = verifyToken