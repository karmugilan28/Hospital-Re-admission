import React from 'react';

const Analytics = () => {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-slate-800">Advanced Analytics</h1>
            <p className="text-slate-500 mt-2">Detailed predictive analysis reports coming soon.</p>

            <div className="mt-8 bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
                <div className="inline-block p-4 rounded-full bg-slate-50 mb-4">
                    <span className="text-4xl">📊</span>
                </div>
                <h3 className="text-xl font-bold text-slate-700">Analytics Module</h3>
                <p className="text-slate-500 max-w-md mx-auto mt-2">This feature will include detailed cohort analysis and ML model performance metrics.</p>
            </div>
        </div>
    );
};

export default Analytics;
