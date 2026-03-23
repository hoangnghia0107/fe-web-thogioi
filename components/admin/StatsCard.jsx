import { cn } from '@/lib/utils';

export default function StatsCard({ title, value, icon: Icon, color = 'bg-primary-50 text-primary-600', trend }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-dark-400 text-sm font-medium">{title}</p>
          <p className="font-heading font-black text-3xl text-dark-800 mt-1">{value}</p>
          {trend && <p className="text-xs text-dark-400 mt-1">{trend}</p>}
        </div>
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', color)}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
