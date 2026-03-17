const express = require("express")
const { readDb,validateNewuser,validateLogin,autorizationLogin,newSession, getdataWithid ,getRole} = require("../middleware")
const path = require("path")
const fs = require("fs").promises
const authRouter = express.Router()


authRouter.post("/register",readDb(path.join(path.resolve(),"db","users.json")),validateNewuser,async(req,res,next)=>{
   const{data,elm,body}=res.locals
    if(data.some(elm=>elm.email === body.email)){
      return  res.status(404).set({"content-type":"application/json"}).json({message:"user with this email already been"})
    }
    else{
        data.push(body)
        await fs.writeFile(path.join(path.resolve(),"db","users.json"),JSON.stringify(data))
        res.status(200).set({"content-type":"application/json"}).json({message:"person was added"})
    }
})



authRouter.post("/login",readDb(path.join(path.resolve(),"db","users.json")),validateLogin,autorizationLogin,newSession,async(req,res,next)=>{
res.status(200).set({"content-type":"application/json"}).json({message:"welcome"})
})


authRouter.post("/add/:id",readDb(path.join(path.resolve(),"db","products.json")),getdataWithid,getRole,readDb(path.join(path.resolve(),"db","basket.json")),async(req,res,next)=>{

  const {data,elm,role}=res.locals
  data.push(elm)
 if(role === "user"){
  await fs.writeFile(path.join(path.resolve(),"db","basket.json"),JSON.stringify(data))

 return res.status(200).set({"content-type":"application/json"}).json({message:"product add"})
 }
 else{
  res.status(404).json({message:"you are not user"})
 }
})



module.exports.authRouter = authRouter