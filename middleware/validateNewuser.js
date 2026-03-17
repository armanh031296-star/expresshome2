const { schemaRegister } = require("../schema")



const validateNewuser = async (req,res,next)=>{

    try{

     const body = await schemaRegister.validateAsync(req.body)
     body.id = new Date().getTime()
     body.role = "user"
      res.locals.body = body
      next()
      
    }
    catch(err){
     res.status(404).json(err)
    }
}


module.exports.validateNewuser = validateNewuser