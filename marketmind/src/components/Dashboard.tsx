import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Users, 
  Target, 
  Zap,
  TrendingUp
} from 'lucide-react';

const data = [
  { name: 'Jan', campaigns: 4, leads: 120, revenue: 2400 },
  { name: 'Feb', campaigns: 7, leads: 190, revenue: 3200 },
  { name: 'Mar', campaigns: 5, leads: 150, revenue: 2800 },
  { name: 'Apr', campaigns: 9, leads: 240, revenue: 4500 },
  { name: 'May', campaigns: 12, leads: 310, revenue: 5200 },
  { name: 'Jun', campaigns: 10, leads: 280, revenue: 4800 },
];

const StatCard = ({ title, value, trend, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
    </div>
    <div className="mt-4 flex items-center gap-1">
      {trend > 0 ? (
        <ArrowUpRight size={16} className="text-emerald-500" />
      ) : (
        <ArrowDownRight size={16} className="text-rose-500" />
      )}
      <span className={`text-sm font-semibold ${trend > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
        {Math.abs(trend)}%
      </span>
      <span className="text-sm text-slate-400 ml-1">vs last month</span>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-slate-900">Intelligence Overview</h1>
        <p className="text-slate-500 mt-1">Real-time performance metrics and AI insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Leads" 
          value="1,284" 
          trend={12.5} 
          icon={Users} 
          color="bg-indigo-500" 
        />
        <StatCard 
          title="Conversion Rate" 
          value="3.2%" 
          trend={2.1} 
          icon={Target} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="AI Campaigns" 
          value="42" 
          trend={8.4} 
          icon={Zap} 
          color="bg-amber-500" 
        />
        <StatCard 
          title="Market Reach" 
          value="850k" 
          trend={-1.2} 
          icon={TrendingUp} 
          color="bg-slate-800" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Growth Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Lead Acquisition</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="leads" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
