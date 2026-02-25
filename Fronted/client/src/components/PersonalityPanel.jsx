export default function PersonalityPanel({data}){
return(
<div className="mt-4 p-3 rounded-xl bg-white/10 text-center">

<p className="font-semibold">
Type: {data.personality}
</p>

<p className="text-sm text-white/80">
Pattern: {data.pattern}
</p>

</div>
)
}