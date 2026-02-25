function entropyScore(password){

let pool=0

if(/[a-z]/.test(password)) pool+=26
if(/[A-Z]/.test(password)) pool+=26
if(/[0-9]/.test(password)) pool+=10
if(/[^A-Za-z0-9]/.test(password)) pool+=32

let entropy = password.length * Math.log2(pool||1)

return Math.min(100, Math.round(entropy))
}

module.exports = entropyScore