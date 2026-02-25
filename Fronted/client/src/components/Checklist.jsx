export default function Checklist({checks}){

const Item=({ok,label})=>(
<p className="text-sm">{ok?"✅":"❌"} {label}</p>
)

return(
<div className="mt-4 space-y-1">
<Item ok={checks.length} label="8+ Characters"/>
<Item ok={checks.upper} label="Uppercase"/>
<Item ok={checks.number} label="Number"/>
<Item ok={checks.symbol} label="Symbol"/>
</div>
)
}