// frontend/src/App.jsx
// UI and Analytics Layout
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
// 🆕 IMPORT EXCEL UTILITY ENGINE
import * as XLSX from 'xlsx';

export default function App() {
  const [pipelineRegistry, setPipelineRegistry] = useState([]);
  const [clientProfileForm, setClientProfileForm] = useState({
    name: '', company: '', email: '', phone: '', value: '', assignedBDA: '', notes: ''
  });
  const [activeTokenId, setActiveTokenId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

 const NETWORK_ENDPOINT = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/api/leads';

  const synchronizeDatabasePool = async () => {
    try {
      const serverResponse = await fetch(NETWORK_ENDPOINT);
      const translatedJson = await serverResponse.json();
      if (Array.isArray(translatedJson)) setPipelineRegistry(translatedJson);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { synchronizeDatabasePool(); }, []);

  const handleInputTracking = (e) => {
    setClientProfileForm({ ...clientProfileForm, [e.target.name]: e.target.value });
  };

  const executeFormSubmission = async (e) => {
    e.preventDefault();
    const networkMethod = activeTokenId ? 'PUT' : 'POST';
    const finalUrl = activeTokenId ? `${NETWORK_ENDPOINT}/${activeTokenId}` : NETWORK_ENDPOINT;

    const structuredPayload = {
      name: clientProfileForm.name.trim(),
      company: clientProfileForm.company.trim(),
      email: clientProfileForm.email.trim(),
      phone: clientProfileForm.phone.trim(), 
      value: clientProfileForm.value ? Number(clientProfileForm.value) : 0, 
      assignedBDA: clientProfileForm.assignedBDA.trim() || 'Unassigned',
      notes: clientProfileForm.notes.trim() || ''
    };

    try {
      const res = await fetch(finalUrl, {
        method: networkMethod,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(structuredPayload)
      });
      if (res.ok) {
        setClientProfileForm({ name: '', company: '', email: '', phone: '', value: '', assignedBDA: '', notes: '' });
        setActiveTokenId(null);
        synchronizeDatabasePool(); 
      }
    } catch (err) { console.error(err); }
  };

  const commitStageTransition = async (id, stage) => {
    try {
      const res = await fetch(`${NETWORK_ENDPOINT}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: stage })
      });
      if (res.ok) synchronizeDatabasePool();
    } catch (err) { console.error(err); }
  };

  const dispatchRegistryPurge = async (id) => {
    if (window.confirm('Are you strictly sure you want to remove this record?')) {
      try {
        await fetch(`${NETWORK_ENDPOINT}/${id}`, { method: 'DELETE' });
        synchronizeDatabasePool();
      } catch (err) { console.error(err); }
    }
  };

  // 🆕 ACTION 5: EXCEL SPREADSHEET LEDGER GENERATOR
  const triggerExcelDownload = () => {
    if (pipelineRegistry.length === 0) {
      alert("No data available in the registry pool to export.");
      return;
    }

    // Clean data nodes formatting mapping for high-end sheet look
    const sanitizedRows = pipelineRegistry.map((item, index) => ({
      'S.No': index + 1,
      'Client Name': item.name,
      'Corporate Entity (Company)': item.company,
      'Email Node': item.email,
      'Contact Phone': item.phone,
      'Contract Value (INR)': item.value || 0,
      'Lifecycle Stage Status': item.status,
      'Assigned BDA Handler': item.assignedBDA || 'Unassigned',
      'Interaction Logs/Notes': item.notes || '',
      'Created Date': new Date(item.createdAt).toLocaleDateString()
    }));

    const structuralWorksheet = XLSX.utils.json_to_sheet(sanitizedRows);
    const structuralWorkbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(structuralWorkbook, structuralWorksheet, 'Pipeline Registry Ledger');
    
    // Direct browser data packet dispatch injection download trigger
    XLSX.writeFile(structuralWorkbook, `Metallic_Corp_Pipeline_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const toggleModificationMode = (obj) => {
    setActiveTokenId(obj._id);
    setClientProfileForm({
      name: obj.name || '', company: obj.company || '', email: obj.email || '',
      phone: obj.phone || '', value: obj.value || '', assignedBDA: obj.assignedBDA || '', notes: obj.notes || ''
    });
  };

  const isDataValid = Array.isArray(pipelineRegistry);
  
  const filteredPipelineRegistry = isDataValid
    ? pipelineRegistry.filter((r) => {
        const match = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.company.toLowerCase().includes(searchQuery.toLowerCase());
        return match && (statusFilter === 'All' || r.status === statusFilter);
      })
    : [];

  const calculatedTotalRevenue = isDataValid ? pipelineRegistry.reduce((acc, l) => acc + (l.status === 'Won' ? Number(l.value || 0) : 0), 0) : 0;
  const aggregateActiveLeads = isDataValid ? pipelineRegistry.filter(r => r.status !== 'Won' && r.status !== 'Lost').length : 0;

  const chartStages = ['New', 'Contacted', 'In Negotiation', 'Won', 'Lost'];
  const pieChartData = chartStages.map(s => ({ name: s, value: isDataValid ? pipelineRegistry.filter(r => r.status === s).length : 0 })).filter(i => i.value > 0);

  const COLORS = { 'New': '#6366f1', 'Contacted': '#0ea5e9', 'In Negotiation': '#f59e0b', 'Won': '#10b981', 'Lost': '#f43f5e' };

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans selection:bg-indigo-500">
      <header className="bg-neutral-950 border-b border-neutral-800 py-5 px-8 flex justify-between items-center shadow-lg">
        <div>
          <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 tracking-wide">
            🏭 METALLIC CORP BDA LIFECYCLE TRACKER
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5 font-medium tracking-tight">Enterprise Industrial Logistics Pipeline System</p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-full px-4 py-1.5 text-xs text-indigo-400 font-bold tracking-wider uppercase">
          Live Connection Stable
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 shadow-xl">
            <h3 className="text-xs font-bold uppercase text-neutral-500 tracking-widest">Pipeline Account Pool</h3>
            <p className="text-4xl font-extrabold text-neutral-100 mt-2 tracking-tight">{isDataValid ? pipelineRegistry.length : 0}</p>
          </div>
          <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 shadow-xl">
            <h3 className="text-xs font-bold uppercase text-neutral-500 tracking-widest">Active Conversations</h3>
            <p className="text-4xl font-extrabold text-amber-500 mt-2 tracking-tight">{aggregateActiveLeads}</p>
          </div>
          <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 shadow-xl">
            <h3 className="text-xs font-bold uppercase text-neutral-500 tracking-widest">Revenue Realized</h3>
            <p className="text-4xl font-extrabold text-emerald-400 mt-2 tracking-tight">₹{calculatedTotalRevenue.toLocaleString()}</p>
          </div>
        </div>

        {/* Recharts Pie Chart Block */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 shadow-2xl">
          <div className="border-b border-neutral-800 pb-3 mb-6">
            <h3 className="text-xs font-bold uppercase text-neutral-400 tracking-widest">📦 Conversion Share Graph</h3>
            <p className="text-xs text-neutral-500 mt-0.5">Visual allocation of pipeline accounts</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 min-h-[180px]">
            {pieChartData.length === 0 ? (
              <p className="text-xs text-neutral-500 font-medium tracking-wide py-6">Add pipeline node elements below to dynamically render allocation charts.</p>
            ) : (
              <>
                <div className="w-full md:w-1/2 h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieChartData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={5} dataKey="value">
                        {pieChartData.map((entry) => <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#262626', borderRadius: '12px', fontSize: '11px', color: '#f5f5f5' }}/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:w-1/2">
                  {chartStages.map(stage => {
                    const count = isDataValid ? pipelineRegistry.filter(r => r.status === stage).length : 0;
                    if (count === 0) return null;
                    return (
                      <div key={stage} className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-3 flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[stage] }}></div>
                        <div>
                          <p className="text-xs font-bold text-neutral-300">{stage}</p>
                          <p className="text-[11px] font-mono font-bold text-neutral-500 mt-0.5">{count} Leads</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Intake Form */}
          <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 shadow-2xl h-fit space-y-6">
            <h2 className="text-md font-extrabold tracking-wider uppercase text-neutral-300 border-b border-neutral-800 pb-3">
              {activeTokenId ? '✏️ Modify Pipeline Record' : '🚀 Introduce Fresh Account'}
            </h2>
            <form onSubmit={executeFormSubmission} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-neutral-500 tracking-wider mb-1.5">Contact Full Name</label>
                <input type="text" name="name" value={clientProfileForm.name || ''} onChange={handleInputTracking} required className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm text-neutral-100 focus:outline-none focus:border-indigo-500 transition shadow-inner" placeholder="e.g. Rajesh Vardhan" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-neutral-500 tracking-wider mb-1.5">Manufacturing Account Entity</label>
                <input type="text" name="company" value={clientProfileForm.company || ''} onChange={handleInputTracking} required className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm text-neutral-100 focus:outline-none focus:border-indigo-500 transition shadow-inner" placeholder="e.g. Apex Structures Pvt Ltd" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-neutral-500 tracking-wider mb-1.5">Email Node</label>
                  <input type="email" name="email" value={clientProfileForm.email || ''} onChange={handleInputTracking} required className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm text-neutral-100 focus:outline-none focus:border-indigo-500 transition shadow-inner" placeholder="name@corporate.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-neutral-500 tracking-wider mb-1.5">Contact Wire String (Phone)</label>
                  <input type="text" name="phone" value={clientProfileForm.phone || ''} onChange={handleInputTracking} required className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm text-neutral-100 focus:outline-none focus:border-indigo-500 transition shadow-inner" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-neutral-500 tracking-wider mb-1.5">Deal Estimate (INR)</label>
                  <input type="number" name="value" value={clientProfileForm.value || ''} onChange={handleInputTracking} className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm text-neutral-100 focus:outline-none focus:border-indigo-500 transition shadow-inner" placeholder="Amount in ₹" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-neutral-500 tracking-wider mb-1.5">Assigned BDA Handler</label>
                  <input type="text" name="assignedBDA" value={clientProfileForm.assignedBDA || ''} onChange={handleInputTracking} className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm text-neutral-100 focus:outline-none focus:border-indigo-500 transition shadow-inner" placeholder="e.g. Vikram K." />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-neutral-500 tracking-wider mb-1.5">Interaction Execution Notes</label>
                <textarea name="notes" value={clientProfileForm.notes || ''} onChange={handleInputTracking} rows="3" className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm text-neutral-100 focus:outline-none focus:border-indigo-500 transition shadow-inner resize-none" placeholder="Enter batch volume requirement logs..."></textarea>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-indigo-600 text-white font-semibold text-xs uppercase tracking-widest py-3 rounded-xl hover:opacity-90 active:scale-[0.99] transition duration-200 shadow-lg cursor-pointer">
                  {activeTokenId ? 'Apply System Rewrite' : 'Commit Record To Cloud'}
                </button>
                {activeTokenId && (
                  <button type="button" onClick={() => { setActiveTokenId(null); setClientProfileForm({ name: '', company: '', email: '', phone: '', value: '', assignedBDA: '', notes: '' }); }} className="bg-neutral-800 border border-neutral-700 text-neutral-400 font-bold text-xs uppercase px-4 rounded-xl hover:bg-neutral-700 transition cursor-pointer">X</button>
                )}
              </div>
            </form>
          </div>

          {/* Matrix Ledger Display Grid */}
          <div className="lg:col-span-2 bg-neutral-950 rounded-2xl border border-neutral-800 shadow-2xl overflow-hidden flex flex-col">
            
            {/* SEARCH CONTROLS + EXCEL EXPORT BUTTON LAYER */}
            <div className="px-6 py-5 border-b border-neutral-800 flex flex-col md:flex-row md:items-center gap-4 bg-neutral-950">
              <div className="flex-1">
                <h2 className="text-md font-extrabold tracking-wider uppercase text-neutral-300">Live Operating Pipeline Logs</h2>
                <span className="text-xs text-neutral-500 font-semibold">{filteredPipelineRegistry.length} Nodes Mapped</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                {/* 🆕 THE GAAND FAAD BUTTON: EXCEL DOWNLOAD */}
                <button 
                  onClick={triggerExcelDownload}
                  className="bg-emerald-600 text-white font-bold text-xs rounded-xl px-4 py-2 hover:bg-emerald-500 transition active:scale-[0.98] shadow-md cursor-pointer uppercase tracking-wider"
                >
                  📥 Export Ledger
                </button>

                <input type="text" placeholder="🔍 Search clients..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-neutral-200 focus:outline-none focus:border-indigo-500 transition w-full sm:w-48 shadow-inner" />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs font-bold text-indigo-400 focus:outline-none cursor-pointer">
                  <option value="All">🎯 All Stages</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Negotiation">In Negotiation</option>
                  <option value="Won">Won</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-900/50 border-b border-neutral-800 text-[11px] font-bold text-neutral-500 uppercase tracking-widest">
                    <th className="px-6 py-4.5">Client & Industry Details</th>
                    <th className="px-6 py-4.5">Contract Value</th>
                    <th className="px-6 py-4.5">Account Owner</th>
                    <th className="px-6 py-4.5">Current Lifecycle Stage</th>
                    <th className="px-6 py-4.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800 text-sm">
                  {filteredPipelineRegistry.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-16 text-xs text-neutral-500 font-medium tracking-wide">No matching pipeline entries discovered.</td>
                    </tr>
                  ) : (
                    filteredPipelineRegistry.map((record) => (
                      <tr key={record._id} className="hover:bg-neutral-900/30 transition-colors duration-150">
                        <td className="px-6 py-4">
                          <div className="font-bold text-neutral-200 tracking-tight">{record.name}</div>
                          <div className="text-xs text-neutral-500 mt-0.5">{record.company} • {record.email}</div>
                        </td>
                        <td className="px-6 py-4 font-mono font-bold text-neutral-300">₹{Number(record.value || 0).toLocaleString()}</td>
                        <td className="px-6 py-4 text-xs font-semibold text-neutral-400 tracking-wide">{record.assignedBDA || <span className="text-neutral-600 italic">Unassigned</span>}</td>
                        <td className="px-6 py-4">
                          <select value={record.status} onChange={(e) => commitStageTransition(record._id, e.target.value)} className="text-xs font-bold px-2.5 py-1 rounded-lg border border-neutral-700 bg-neutral-900 text-indigo-400 cursor-pointer focus:outline-none">
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="In Negotiation">In Negotiation</option>
                            <option value="Won">Won</option>
                            <option value="Lost">Lost</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-right space-x-3 text-xs font-bold tracking-wide">
                          <button onClick={() => toggleModificationMode(record)} className="text-indigo-400 hover:text-indigo-300 transition cursor-pointer">Edit</button>
                          <button onClick={() => dispatchRegistryPurge(record._id)} className="text-rose-500 hover:text-rose-400 transition cursor-pointer">Remove</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}