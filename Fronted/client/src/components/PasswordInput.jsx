import { useState } from "react";
import axios from "axios";
import StrengthMeter from "./StrengthMeter";
import Suggestions from "./Suggestions";
import Checklist from "./Checklist";
import PersonalityPanel from "./PersonalityPanel";
import ReasoningPanel from "./ReasoningPanel"
import ScoreBars from "./ScoreBars"
import PredictabilityPanel from "./PredictabilityPanel"
import ImprovedSuggestion from "./ImprovedSuggestion"




export default function PasswordInput(){

  const [password,setPassword]=useState("")
  const [result,setResult]=useState(null)
  const [show,setShow]=useState(false)
  const [loading,setLoading]=useState(false)

  async function handleChange(e){
    const val = e.target.value
    setPassword(val)

    if(!val){
      setResult(null)
      return
    }

    try{
      setLoading(true)

      const res = await axios.post(
        "http://localhost:5000/analyze",
        { password: val }
      )

      setResult(res.data)
      setLoading(false)

    }catch(err){
      console.log("API ERROR:",err)
      setLoading(false)
    }
  }

  return(
    <div>

      {/* INPUT */}
      <div className="relative">

        <input
          type={show ? "text":"password"}
          value={password}
          onChange={handleChange}
          placeholder="Create thoughtful password..."
          className="w-full p-3 rounded-xl bg-white/20 outline-none placeholder-white/70"
        />

        <button
          onClick={()=>setShow(!show)}
          className="absolute right-3 top-3 text-sm"
        >
          {show ? "Hide":"Show"}
        </button>

      </div>

      {/* LOADING */}
      {loading && (
        <p className="text-sm mt-3 text-center animate-pulse">
          Analyzing password...
        </p>
      )}

      {/* RESULT */}
      {result && !loading && (
        <div className="animate-fadeIn">

          <StrengthMeter score={result.final}/>

          <Checklist
            checks={{
              length: result.entropy>40,
              upper: /[A-Z]/.test(password),
              number: /[0-9]/.test(password),
              symbol: /[^A-Za-z0-9]/.test(password)
            }}
          />

          <PersonalityPanel data={{
            personality: result.level,
            pattern: result.pattern
          }}/>

          <Suggestions feedback={result.reasoning}/>
          <ScoreBars data={result}/>
<ReasoningPanel reasons={result.reasoning}/>
<PredictabilityPanel risk={result.predictability}/>

{result?.improved && (
  <ImprovedSuggestion password={result.improved}/>
)}
        </div>
      )}

    </div>
  )
}