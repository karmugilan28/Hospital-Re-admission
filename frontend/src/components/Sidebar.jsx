import React from 'react';
import { LayoutDashboard, Users, UserPlus, FileText, Settings, Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Users, label: 'All Patients', path: '/patients' },
        { icon: UserPlus, label: 'Admission', path: '/admission' },
        { icon: Activity, label: 'Analytics', path: '/analytics' },
    ];

    return (
        <div className="h-screen w-64 bg-slate-900 text-white flex flex-col p-4 shadow-2xl fixed left-0 top-0">
            <div className="flex items-center gap-3 px-4 py-6 mb-6">
                <div className="bg-emerald-500 p-2 rounded-lg">
                    <Activity size={24} className="text-white" />
                </div>
                <div>
                    <h1 className="text-xl font-bold tracking-tight">MediPredict</h1>
                    <p className="text-xs text-slate-400">Readmission AI</p>
                </div>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
                ${isActive
                                    ? 'bg-emerald-500/10 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)] border border-emerald-500/20'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1'
                                }`}
                        >
                            <Icon size={20} className={isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-white'} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500"></div>
                    <div>
                        <p className="text-sm font-medium">Dr. Smith</p>
                        <p className="text-xs text-slate-400">Cardiology</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
