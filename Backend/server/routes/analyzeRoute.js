const express = require("express");
const router = express.Router();

/* ---------- helpers ---------- */

function calcEntropy(p){
 return Math.min(100, Math.floor(new Set(p).size * 6 + p.length * 2))
}

function intentScore(p){
 let score = 50
 if(/[0-9]/.test(p)) score+=10
 if(/[A-Z]/.test(p)) score+=10
 if(/[^A-Za-z0-9]/.test(p)) score+=15
 return Math.min(score,100)
}

function usabilityScore(p){
 return 100 - Math.min(60,p.length*3)
}

function predictability(p){
 if(/^[0-9]+$/.test(p)) return "High"
 if(/^[a-zA-Z]+$/.test(p)) return "Medium"
 return "Low"
}

function improvePassword(p){
 return p.charAt(0).toUpperCase() + p.slice(1) + Math.floor(Math.random()*90+10) + "@2047"
}

/* ---------- route ---------- */

router.post("/",(req,res)=>{

 const {password} = req.body

 if(!password)
  return res.status(400).json({error:"Password required"})

 const entropy = calcEntropy(password)
 const intent = intentScore(password)
 const usability = usabilityScore(password)
 const risk = predictability(password)

 const final = Math.floor((entropy+intent+usability)/3)

 let level="Weak"
 if(final>40) level="Moderate"
 if(final>70) level="Strong"

 const pattern =
 /^[0-9]+$/.test(password) ? "Only Numbers":
 /^[a-zA-Z]+$/.test(password) ? "Only Letters":
 "Mixed"

 const reasoning = []

 if(password.length<8) reasoning.push("Password is too short")
 if(!/[A-Z]/.test(password)) reasoning.push("Add uppercase letters")
 if(!/[0-9]/.test(password)) reasoning.push("Include numbers")
 if(!/[^A-Za-z0-9]/.test(password)) reasoning.push("Add symbols for stronger security")

 res.json({
  entropy,
  intent,
  usability,
  final,
  level,
  pattern,
  reasoning,
  predictability:risk,
  improved: improvePassword(password)
 })
})

module.exports = router