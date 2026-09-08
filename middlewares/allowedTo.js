const httpStatus = require("../utils/httpStatusText")
module.exports = (...roles) =>{
    return(req,res,next) => {
        if(!roles.includes(req.currentUser.role)){
            console.log(req.currentUser.role)
            return res.status(401).json({status:httpStatus.FAIL , data :"you are not authorized to take this action"})
        }
        next()
    }
}