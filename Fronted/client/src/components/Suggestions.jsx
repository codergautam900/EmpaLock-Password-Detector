export default function Suggestions({feedback}){

if(!feedback.length)
return <p className="mt-4 text-green-300 text-center">Perfect password ✔</p>

return(
<div className="mt-4">

<p className="font-semibold mb-2">Suggestions</p>

<ul className="text-sm space-y-1">
{feedback.map((f,i)=><li key={i}>• {f}</li>)}
</ul>

</div>
)
}