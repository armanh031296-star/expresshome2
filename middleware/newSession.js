const fs = require("fs").promises
const path = require("path")
const newSession= async(req,res,next)=>{
    const {elm}=res.locals
  fs.writeFile(path.join(path.resolve(),"db","auth.json"),JSON.stringify([elm]))
  next()
}


module.exports.newSession = newSession