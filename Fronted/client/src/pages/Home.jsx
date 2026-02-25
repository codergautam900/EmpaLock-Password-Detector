import PasswordInput from "../components/PasswordInput";

export default function Home(){
return(
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

<div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 w-[420px] text-white">

<h1 className="text-3xl font-bold text-center mb-2">
EmpathPass
</h1>

<p className="text-center text-sm mb-6 text-white/70">
Human-Centered Password Intelligence
</p>

<PasswordInput/>

</div>
</div>
)
}