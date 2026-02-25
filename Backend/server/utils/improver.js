function improvePassword(password){

 let improved = password

 if(!/[A-Z]/.test(improved))
   improved = improved.charAt(0).toUpperCase() + improved.slice(1)

 if(!/[0-9]/.test(improved))
   improved += Math.floor(Math.random()*90+10)

 if(!/[^A-Za-z0-9]/.test(improved))
   improved += "@"

 if(improved.length < 10)
   improved += "2047"

 return improved
}

module.exports = improvePassword