const express = require("express")
const { readDb,getdataWithid ,getRole} = require("../middleware")
const path = require("path")
const fs = require("fs").promises

const apiRouter = express.Router()


apiRouter.get("/users",readDb(path.join(path.resolve(),"db","users.json")),async(req,res,next)=>{
    const {data} =res.locals
    res.status(200).set({"content-type":"application/json"}).json(data)
})
apiRouter.get("/users/:id",readDb(path.join(path.resolve(),"db","users.json")),getdataWithid,async(req,res,next)=>{
    const {elm} =res.locals
    res.status(200).set({"content-type":"application/json"}).json(elm)
})


apiRouter.get("/products",readDb(path.join(path.resolve(),"db","products.json")),async(req,res,next)=>{
   const {data} =res.locals
   res.status(200).set({"content-type":"application/json"}).json(data)
})

apiRouter.get("/products/:id",readDb(path.join(path.resolve(),"db","products.json")),getdataWithid,async(req,res,next)=>{
    const {elm} =res.locals
    res.status(200).set({"content-type":"application/json"}).json(elm)
})


apiRouter.get("/basket",readDb(path.join(path.resolve(),"db","basket.json")),async(req,res,next)=>{
    const {data} = res.locals

    res.status(200).set({"content-type":"application/json"}).json(data)
})

apiRouter.get("/basket/:id",readDb(path.join(path.resolve(),"db","basket.json")),getdataWithid,async(req,res,next)=>{
    const {elm} =res.locals
    res.status(200).set({"content-type":"application/json"}).json(elm)
})

apiRouter.delete("/products/:id",readDb(path.join(path.resolve(),"db","products.json")),getdataWithid,getRole,async(req,res,next)=>{
    const {role,data,elm}=res.locals
    

    if(role !== "admin"){
        res.status(404).set({"content-type":"application/json"}).json({message:"you are not admin"})
        return
    }

    const newData = data.filter(product=> product.id !== elm.id)
    await fs.writeFile(path.join(path.resolve(),"db","products.json"),JSON.stringify(newData))
     res.status(200).set({"content-type":"application/json"}).json({message:"product deleted"})

})


module.exports.apiRouter =apiRouter