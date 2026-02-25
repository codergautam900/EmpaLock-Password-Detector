import { motion } from "framer-motion";

/* ---------- REUSABLE BAR ---------- */
function MetricBar({ label, value }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0));

  return (
    <div className="space-y-1">

      {/* label row */}
      <div className="flex justify-between text-sm font-medium">
        <span>{label}</span>
        <span>{safe}</span>
      </div>

      {/* track */}
      <div className="w-full h-2 bg-white/20 rounded-xl overflow-hidden">

        {/* animated fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: safe + "%" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-2 rounded-xl bg-gradient-to-r from-green-400 via-emerald-400 to-green-500"
        />

      </div>

    </div>
  );
}


/* ---------- MAIN COMPONENT ---------- */
export default function ScoreBars({ data }) {

  if (!data) return null;

  const metrics = [
    { label: "Entropy Strength", value: data.entropy },
    { label: "Intent Structure", value: data.intent },
    { label: "Usability Balance", value: data.usability }
  ];

  return (
    <div className="mt-5 p-5 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg space-y-4 border border-white/10">

      <h3 className="text-sm font-semibold tracking-wide opacity-80">
        Security Metrics Analysis
      </h3>

      {metrics.map((m, i) => (
        <MetricBar key={i} label={m.label} value={m.value} />
      ))}

    </div>
  );
}