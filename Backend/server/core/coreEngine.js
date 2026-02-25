const entropy = require("../engines/entropyEngine")
const pattern = require("../engines/patternEngine")
const intent = require("../engines/intentEngine")
const usability = require("../engines/usabilityEngine")

function analyze(password){

const entropyScore = entropy(password)

const patternResult = pattern(password)

const intentScore = intent(password)

const usabilityScore = usability(password)

const finalScore =
(0.4*entropyScore) +
(0.35*intentScore) +
(0.25*usabilityScore) -
patternResult.penalty

let level="Weak"
if(finalScore>40) level="Moderate"
if(finalScore>70) level="Strong"
if(finalScore>90) level="Elite"

return{
entropy:Math.round(entropyScore),
intent:Math.round(intentScore),
usability:Math.round(usabilityScore),
pattern:patternResult.pattern,
final:Math.max(0,Math.round(finalScore)),
level,
reasoning:generateReason(password,patternResult.pattern)
}
}

function generateReason(password,pattern){

let reasons=[]

if(password.length>=8)
reasons.push("Length is sufficient")

if(/[A-Z]/.test(password))
reasons.push("Contains uppercase")

if(/[0-9]/.test(password))
reasons.push("Contains numbers")

if(/[^A-Za-z0-9]/.test(password))
reasons.push("Contains symbols")

reasons.push("Pattern type: "+pattern)

return reasons
}

module.exports = analyze