
const getdataWithid = async(req,res,next)=>{
    const {id} = req.params
    const {data}=res.locals

    const elm = data.find(elm => String(elm.id) === String(id))

    if(elm){
        res.locals.elm = elm
     return   next()
    }
    else{
        res.status(404).set({"content-type":"application/json"}).json({message:"data with this id not found"})
    }

    
}

module.exports.getdataWithid =getdataWithid