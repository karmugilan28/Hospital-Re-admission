import React, { useEffect, useState } from 'react';
import { Search, Filter, Edit2, Save, X } from 'lucide-react';

const PatientList = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = () => {
        fetch('http://127.0.0.1:5001/api/patients')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setPatients(data);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch patients", err);
                setLoading(false);
            });
    };

    const startEdit = (patient) => {
        setEditingId(patient.id);
        setEditForm({
            name: patient.name,
            age: patient.age,
            diagnosis: patient.diagnosis
        });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditForm({});
    };

    const saveEdit = async (id) => {
        try {
            const response = await fetch(`http://127.0.0.1:5001/api/patients/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editForm)
            });

            if (response.ok) {
                fetchPatients(); // Refresh list
                setEditingId(null);
                setEditForm({});
            } else {
                alert("Failed to update patient");
            }
        } catch (error) {
            console.error("Error updating patient", error);
            alert("Error connecting to server");
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">All Patients</h1>
                    <p className="text-slate-500 mt-1">Manage and monitor patient readmission risks</p>
                </div>
                <button className="bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-medium shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 transition-all">
                    Export Report
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search patients..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                        />
                    </div>
                    <button className="px-4 py-2 border border-slate-200 rounded-xl flex items-center gap-2 text-slate-600 hover:bg-slate-50 text-sm font-medium">
                        <Filter size={18} />
                        Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Patient Name</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Age</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Admission Date</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Diagnosis</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Risk Score</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-slate-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr><td colSpan="7" className="p-8 text-center text-slate-500">Loading patients...</td></tr>
                            ) : patients.length === 0 ? (
                                <tr><td colSpan="7" className="p-8 text-center text-slate-500">No patients found.</td></tr>
                            ) : (
                                patients.map((patient) => (
                                    <tr key={patient.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            {editingId === patient.id ? (
                                                <input
                                                    type="text"
                                                    value={editForm.name}
                                                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                                    className="px-2 py-1 border border-emerald-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                                                />
                                            ) : (
                                                <span className="font-semibold text-slate-700">{patient.name}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {editingId === patient.id ? (
                                                <input
                                                    type="number"
                                                    value={editForm.age}
                                                    onChange={(e) => setEditForm({ ...editForm, age: e.target.value })}
                                                    className="w-16 px-2 py-1 border border-emerald-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                                                />
                                            ) : (
                                                <span className="text-slate-500 text-sm">{patient.age}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-slate-500 text-sm">{patient.admission_date}</td>
                                        <td className="px-6 py-4 text-slate-500 text-sm max-w-xs">
                                            {editingId === patient.id ? (
                                                <input
                                                    type="text"
                                                    value={editForm.diagnosis}
                                                    onChange={(e) => setEditForm({ ...editForm, diagnosis: e.target.value })}
                                                    className="w-full px-2 py-1 border border-emerald-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                                                />
                                            ) : (
                                                <span className="truncate block">{patient.diagnosis}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-full bg-slate-100 rounded-full h-2 w-24 overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${patient.risk_level === 'High' ? 'bg-rose-500' :
                                                                patient.risk_level === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                                                            }`}
                                                        style={{ width: `${patient.readmission_risk_score}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium text-slate-600">{patient.readmission_risk_score}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${patient.risk_level === 'High' ? 'bg-rose-100 text-rose-800' :
                                                    patient.risk_level === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                                                }`}>
                                                {patient.risk_level} Risk
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {editingId === patient.id ? (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => saveEdit(patient.id)}
                                                        className="text-emerald-600 hover:text-emerald-700 p-1"
                                                    >
                                                        <Save size={18} />
                                                    </button>
                                                    <button
                                                        onClick={cancelEdit}
                                                        className="text-slate-400 hover:text-slate-600 p-1"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => startEdit(patient)}
                                                    className="text-slate-400 hover:text-emerald-600 p-1"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PatientList;
