export default function PredictabilityPanel({data}){

 if(!data) return null

 return(
  <div className="mt-4 p-4 rounded-xl bg-red-500/10">

   <h3 className="font-semibold mb-2">
    Predictability Risk: {data.level}
   </h3>

   <p className="text-sm mb-2">
    Risk Score: {data.score}
   </p>

   <ul className="text-sm space-y-1">
    {data.reasons.map((r,i)=>(
     <li key={i}>• {r}</li>
    ))}
   </ul>

  </div>
 )
}