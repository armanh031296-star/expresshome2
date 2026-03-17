
const autorizationLogin =async(req,res,next)=>{
    const {body,data} =res.locals
    
    const elm = data.find((elm)=>{
        return elm.email === body.email && elm.password === body.password
    })
console.log(elm)
    if(elm){
        res.locals.elm = elm
         next()
        return 
    }

    res.status(404).set({"content-type":"application/json"}).json("user not found")
}


module.exports.autorizationLogin=autorizationLogin