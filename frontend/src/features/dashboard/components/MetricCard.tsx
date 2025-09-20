interface MetricCardProps {
  label: string
  value: string
  helper?: string
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, helper }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    {helper && <p className="mt-2 text-xs text-slate-400">{helper}</p>}
  </div>
)
