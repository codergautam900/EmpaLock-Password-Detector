const express = require("express")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/analyze",require("./routes/analyzeRoute"))

app.get("/",(req,res)=>{
 res.send("EmpathPass API Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>console.log("Server running on "+PORT))