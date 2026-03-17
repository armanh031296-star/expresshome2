const { schemaLogin } = require("../schema")



const validateLogin = async (req,res,next)=>{
    try{
     const body = await schemaLogin.validateAsync(req.body)
     res.locals.body = body
     next()
    }
    catch(err){
        res.status(404).set({"content-type":"application/json"}).json(err)
         
    }

}


module.exports.validateLogin =validateLogin