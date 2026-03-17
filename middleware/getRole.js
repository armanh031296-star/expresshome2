const fs = require("fs").promises
const path = require("path")
const getRole = async(req,res,next)=>{

    try{
        const data =JSON.parse(await fs.readFile(path.join(path.resolve(),"db","auth.json"),"utf-8"))

        if(data.length === 0){
            res.status(404).set({"content-type":"application/json"}).json({message:"user not autorizated"})

           return
        }
         res.locals.role = data[0].role
         next()
    }
    catch(err){
        res.status(500).set({"content-type":"application/json"}).json(err)
    }
}

module.exports.getRole = getRole