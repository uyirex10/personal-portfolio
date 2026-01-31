export default function ProgressBar({ label, value }) {
  const clamped = Math.min(100, Math.max(0, Number(value)))

  return (
    <div className="space-y-1" role="group" aria-label={`${label}: ${clamped}%`}>
      <div className="flex justify-between text-sm">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {label}
        </span>
        <span className="text-slate-500 dark:text-slate-400">{clamped}%</span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-slate-600 transition-all duration-500 dark:bg-slate-400"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
