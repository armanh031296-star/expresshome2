const express = require("express")
const app = express()
const fs = require("fs").promises
const path = require("path")
const { apiRouter,authRouter } = require("./routes")


require("dotenv").config()
const port = process.env.PORT || 5000

app.use(express.json())
app.use(express.static("pages"))

app.get("/",async(req,res,next)=>{
   res.status(200).set({"content-type":"text/html"}).sendFile(path.join(path.resolve(),"pages","index.html"))
})

app.use("/api",apiRouter)

app.use("/auth",authRouter)

app.listen(port , ()=>console.log(`sever is run on ${port}`))

