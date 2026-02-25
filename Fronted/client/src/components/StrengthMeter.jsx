export default function StrengthMeter({score}){

const color =
score<40?"bg-red-500":
score<70?"bg-yellow-400":
"bg-green-500"

return(
<div className="mt-5">

<div className="h-3 w-full bg-white/20 rounded-full overflow-hidden">
<div
className={`h-full ${color} transition-all duration-500`}
style={{width:`${score}%`}}
/>
</div>

<p className="text-center mt-2 text-sm">
Score: {score}/100
</p>

</div>
)
}