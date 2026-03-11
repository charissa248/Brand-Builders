import React from 'react';
import { Users, Search, Filter, MoreVertical, Zap, Loader2, AlertCircle } from 'lucide-react';
import { scoreLead } from '../services/ai';
import { Lead } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const initialLeads: Lead[] = [
  { id: '1', name: 'Alex Rivera', company: 'Nexus Tech', email: 'alex@nexustech.io', status: 'New', lastInteraction: '2 days ago', potentialValue: 12000 },
  { id: '2', name: 'Elena Chen', company: 'Global Logistics', email: 'e.chen@globallog.com', status: 'Qualified', lastInteraction: '1 hour ago', potentialValue: 45000 },
  { id: '3', name: 'Marcus Thorne', company: 'Thorne & Co', email: 'marcus@thorne.co', status: 'Contacted', lastInteraction: '5 days ago', potentialValue: 8000 },
  { id: '4', name: 'Sarah Miller', company: 'Bright Future', email: 'sarah@brightfuture.org', status: 'New', lastInteraction: 'Just now', potentialValue: 25000 },
  { id: '5', name: 'David Kim', company: 'Kimchi Apps', email: 'david@kimchi.dev', status: 'Lost', lastInteraction: '2 weeks ago', potentialValue: 5000 },
];

export default function LeadScoring() {
  const [leads, setLeads] = React.useState<Lead[]>(initialLeads);
  const [scoringId, setScoringId] = React.useState<string | null>(null);

  const handleScoreLead = async (lead: Lead) => {
    setScoringId(lead.id);
    try {
      const insight = await scoreLead(lead);
      setLeads(prev => prev.map(l => l.id === lead.id ? { 
        ...l, 
        score: insight.score, 
        priority: insight.priority,
        aiInsight: insight.reasoning 
      } : l));
    } catch (error) {
      console.error(error);
    } finally {
      setScoringId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Lead Intelligence</h1>
          <p className="text-slate-500 mt-1">AI-powered lead scoring and prioritization.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder="Search leads..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-64"
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Lead</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Potential Value</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">AI Score</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map((lead) => (
                <React.Fragment key={lead.id}>
                  <tr className="hover:bg-slate-50 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                          {lead.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{lead.name}</div>
                          <div className="text-xs text-slate-500">{lead.company}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        lead.status === 'Qualified' ? 'bg-emerald-100 text-emerald-700' :
                        lead.status === 'Lost' ? 'bg-slate-100 text-slate-600' :
                        lead.status === 'Contacted' ? 'bg-amber-100 text-amber-700' :
                        'bg-indigo-100 text-indigo-700'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">
                      ${lead.potentialValue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      {lead.score !== undefined ? (
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                lead.score > 70 ? 'bg-emerald-500' : 
                                lead.score > 40 ? 'bg-amber-500' : 'bg-rose-500'
                              }`} 
                              style={{ width: `${lead.score}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold text-slate-700">{lead.score}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Not scored</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {lead.priority ? (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          lead.priority === 'High' ? 'bg-rose-100 text-rose-700' :
                          lead.priority === 'Medium' ? 'bg-amber-100 text-amber-700' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {lead.priority}
                        </span>
                      ) : '-'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleScoreLead(lead)}
                        disabled={scoringId === lead.id}
                        className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition-all disabled:opacity-50"
                        title="Analyze with AI"
                      >
                        {scoringId === lead.id ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
                      </button>
                    </td>
                  </tr>
                  <AnimatePresence>
                    {lead.aiInsight && (
                      <motion.tr 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-indigo-50/30"
                      >
                        <td colSpan={6} className="px-6 py-3">
                          <div className="flex items-start gap-3 text-sm text-indigo-800">
                            <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="font-bold">AI Insight:</span> {lead.aiInsight}
                            </div>
                          </div>
                        </td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
