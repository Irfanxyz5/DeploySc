import { cn } from '@/lib/utils';
import React from 'react';
import { Package, TrendingUp, Users, DollarSign } from 'lucide-react';

const SUMMARY = [
  { label: 'Total Revenue', value: 'Rp 12.500.000', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Orders', value: '156', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Products', value: '24', icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Customers', value: '890', icon: Users, color: 'text-orange-600', bg: 'bg-orange-50' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SUMMARY.map((item) => (
          <div key={item.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={cn('p-3 rounded-xl', item.bg)}>
                <item.icon className={cn('w-6 h-6', item.color)} />
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">{item.label}</p>
            <h3 className="text-2xl font-bold text-slate-900">{item.value}</h3>
          </div>
        ))}
      </div>

      {/* Recent Activity Placeholder */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4 py-4 border-b border-slate-100 last:border-0">
              <div className="w-10 h-10 rounded-full bg-slate-100" />
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900">Pesanan Baru: Script Bot WhatsApp V1</p>
                <p className="text-xs text-slate-500">Oleh Ahmad Fauzi • 2 jam yang lalu</p>
              </div>
              <div className="text-sm font-bold text-green-600">+Rp 75.000</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
