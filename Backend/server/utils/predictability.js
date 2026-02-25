const commonPasswords = [
 "123456","password","12345678","qwerty","abc123",
 "password123","admin","letmein","welcome"
]

function hasSequence(str){
 const sequences = ["abcdefghijklmnopqrstuvwxyz","0123456789"]
 return sequences.some(seq=>{
  for(let i=0;i<seq.length-3;i++){
   if(str.toLowerCase().includes(seq.slice(i,i+4)))
    return true
  }
  return false
 })
}

function hasKeyboardPattern(str){
 const patterns=["qwerty","asdf","zxcv","qaz","wsx"]
 return patterns.some(p=>str.toLowerCase().includes(p))
}

function hasRepeats(str){
 return /(.)\1{2,}/.test(str)
}

function predictability(password){

 let score = 0
 let reasons=[]

 if(commonPasswords.includes(password.toLowerCase())){
   score+=50
   reasons.push("Common password")
 }

 if(hasSequence(password)){
   score+=20
   reasons.push("Sequential pattern detected")
 }

 if(hasKeyboardPattern(password)){
   score+=20
   reasons.push("Keyboard pattern detected")
 }

 if(hasRepeats(password)){
   score+=10
   reasons.push("Repeated characters")
 }

 let level="Low"

 if(score>60) level="High"
 else if(score>30) level="Medium"

 return {score,level,reasons}
}

module.exports = predictability