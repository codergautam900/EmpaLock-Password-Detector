function intentScore(password){

let score=100

if(password.length<8) score-=30
if(!/[A-Z]/.test(password)) score-=10
if(!/[0-9]/.test(password)) score-=10
if(!/[^A-Za-z0-9]/.test(password)) score-=10

if(/[aeiou]/i.test(password))
score+=5

return Math.max(0,Math.min(100,score))
}

module.exports = intentScore