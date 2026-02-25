import { useState } from "react";

export default function ExplainToggle({result}){

  const [open,setOpen]=useState(false);

  return(
    <div className="mt-5 text-center">

      <button
        onClick={()=>setOpen(!open)}
        className="text-sm underline"
      >
        {open?"Hide reasoning":"Why this score?"}
      </button>

      {open && (
        <p className="mt-2 text-sm text-white/80">
          Score calculated based on structure, predictability,
          character diversity and usability.
        </p>
      )}

    </div>
  )
}