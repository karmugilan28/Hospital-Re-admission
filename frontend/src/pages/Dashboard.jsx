import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Users, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-slate-800 mb-2">{value}</h3>
                <p className={`text-xs font-medium px-2 py-1 rounded-full inline-block ${color === 'emerald' ? 'bg-emerald-100 text-emerald-700' :
                        color === 'amber' ? 'bg-amber-100 text-amber-700' :
                            color === 'rose' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                    {subtext}
                </p>
            </div>
            <div className={`p-3 rounded-xl ${color === 'emerald' ? 'bg-emerald-50 text-emerald-500' :
                    color === 'amber' ? 'bg-amber-50 text-amber-500' :
                        color === 'rose' ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-blue-500'
                }`}>
                <Icon size={24} />
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    // Mock data for charts
    const chartData = [
        { name: 'Mon', admissions: 12, risk: 4 },
        { name: 'Tue', admissions: 19, risk: 8 },
        { name: 'Wed', admissions: 15, risk: 6 },
        { name: 'Thu', admissions: 22, risk: 10 },
        { name: 'Fri', admissions: 28, risk: 15 },
        { name: 'Sat', admissions: 14, risk: 5 },
        { name: 'Sun', admissions: 10, risk: 3 },
    ];

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-800">Dashboard Overview</h1>
                <p className="text-slate-500 mt-2">Welcome back, Dr. Smith. Here's today's readmission analysis.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Patients" value="1,284" subtext="+12% from last month" icon={Users} color="blue" />
                <StatCard title="High Risk" value="42" subtext="Requires attention" icon={AlertTriangle} color="rose" />
                <StatCard title="Low Risk" value="892" subtext="Stable condition" icon={CheckCircle} color="emerald" />
                <StatCard title="Avg Readmission Rate" value="14.2%" subtext="-2.1% improvement" icon={TrendingUp} color="amber" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Admissions</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorAdmissions" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="admissions" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorAdmissions)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Readmission Risk Trends</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} />
                                <Tooltip
                                    cursor={{ fill: '#F1F5F9' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="risk" fill="#F43F5E" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
