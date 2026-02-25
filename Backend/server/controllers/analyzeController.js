const analyze = require("../core/coreEngine")

exports.analyzePassword = (req,res)=>{

const {password}=req.body

if(!password)
return res.status(400).json({error:"Password required"})

const result = analyze(password)

res.json(result)
}