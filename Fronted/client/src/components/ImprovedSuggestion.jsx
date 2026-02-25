export default function ImprovedSuggestion({password}){

 if(!password) return null

 return(
  <div className="mt-4 p-4 rounded-xl bg-green-500/10">

   <h3 className="font-semibold mb-1">
    Suggested Strong Version
   </h3>

   <p className="font-mono text-lg">
     {password}
   </p>

  </div>
 )
}