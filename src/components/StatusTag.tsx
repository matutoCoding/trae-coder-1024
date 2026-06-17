interface StatusTagProps {
  status: string
  type?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'pending'
  size?: 'sm' | 'md'
}

const typeClasses = {
  default: 'bg-slate-600/30 text-slate-300 border-slate-600/50',
  success: 'bg-green-600/20 text-green-400 border-green-600/30',
  warning: 'bg-orange-600/20 text-orange-400 border-orange-600/30',
  danger: 'bg-red-600/20 text-red-400 border-red-600/30',
  info: 'bg-power-blue-600/20 text-power-blue-400 border-power-blue-600/30',
  pending: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
}

export default function StatusTag({ status, type = 'default', size = 'md' }: StatusTagProps) {
  return (
    <span className={`inline-flex items-center border rounded ${typeClasses[type]} ${sizeClasses[size]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-60"></span>
      {status}
    </span>
  )
}
