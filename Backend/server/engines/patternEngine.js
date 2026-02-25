function detectPattern(password){

const p=password.toLowerCase()

if(/123|abc|qwerty|password/.test(p))
return {pattern:"Predictable Sequence", penalty:40}

if(/(.)\1{2,}/.test(p))
return {pattern:"Repeated Characters", penalty:25}

if(/[a-z]+[0-9]+[^a-z0-9]/i.test(password))
return {pattern:"Structured Pattern", penalty:0}

if(/^[a-z]+$/.test(p))
return {pattern:"Only Letters", penalty:20}

return {pattern:"Unstructured", penalty:10}
}

module.exports = detectPattern