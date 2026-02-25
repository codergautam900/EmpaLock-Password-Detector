function usabilityScore(password){

let score=100
const confusing="lI1O0"

for(let c of confusing){
if(password.includes(c)) score-=8
}

if(password.length>18) score-=10

return Math.max(0,score)
}

module.exports = usabilityScore