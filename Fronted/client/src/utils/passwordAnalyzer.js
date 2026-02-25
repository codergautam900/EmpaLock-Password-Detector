export function analyzePassword(password){

  let score = 0;
  let feedback = [];
  let checks = {
    length:false,
    upper:false,
    number:false,
    symbol:false
  }

  if(password.length >= 8){
    score+=20
    checks.length=true
  } else feedback.push("At least 8 characters")

  if(/[A-Z]/.test(password)){
    score+=15
    checks.upper=true
  } else feedback.push("Add uppercase letter")

  if(/[0-9]/.test(password)){
    score+=15
    checks.number=true
  } else feedback.push("Include number")

  if(/[^A-Za-z0-9]/.test(password)){
    score+=20
    checks.symbol=true
  } else feedback.push("Add symbol")

  if(/123|abc|qwerty/i.test(password)){
    score-=20
    feedback.push("Avoid predictable sequence")
  }

  if(/(.)\1{2,}/.test(password)){
    score-=15
    feedback.push("Too many repeated characters")
  }

  // pattern detection
  let pattern="Unstructured";
  if(/[A-Za-z]+[0-9]+[^A-Za-z0-9]/.test(password))
      pattern="Structured Pattern";

  // personality
  let personality="Balanced Creator";
  if(score<40) personality="Predictable Builder";
  else if(score<70) personality="Casual Creator";
  else if(score<90) personality="Structured Thinker";
  else personality="Security Pro";

  score=Math.max(0,Math.min(100,score));

  return{
    score,
    feedback,
    checks,
    pattern,
    personality,
    strength:
      score<40?"Weak":
      score<70?"Moderate":
      score<90?"Strong":"Elite"
  }
}