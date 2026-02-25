export default function ReasoningPanel({reasons}){

 if(!reasons) return null

 return(
  <div className="mt-4 bg-white/10 p-4 rounded-xl">
   <h3 className="font-bold mb-2">Why this score?</h3>

   <ul className="space-y-1 text-sm">
    {reasons.map((r,i)=>(
      <li key={i}>• {r}</li>
    ))}
   </ul>

  </div>
 )
}