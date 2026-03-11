import React from 'react';
import { MessageSquare, Send, Loader2, Copy, Check, User } from 'lucide-react';
import { generateSalesPitch } from '../services/ai';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export default function SalesPitchGenerator() {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const [formData, setFormData] = React.useState({
    prospect: '',
    company: '',
    painPoints: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const pitch = await generateSalesPitch(formData.prospect, formData.company, formData.painPoints);
      setResult(pitch || '');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-slate-900">Sales Pitch Creator</h1>
        <p className="text-slate-500 mt-1">Personalized, high-converting pitches for your prospects.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Prospect Name</label>
              <input 
                required
                type="text"
                placeholder="e.g. Sarah Jenkins"
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={formData.prospect}
                onChange={e => setFormData({...formData, prospect: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Company Info</label>
              <textarea 
                required
                placeholder="e.g. CTO at a growing e-commerce startup in Berlin"
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all h-24 resize-none"
                value={formData.company}
                onChange={e => setFormData({...formData, company: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Pain Points</label>
              <textarea 
                required
                placeholder="e.g. High customer churn, slow manual reporting"
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all h-24 resize-none"
                value={formData.painPoints}
                onChange={e => setFormData({...formData, painPoints: e.target.value})}
              />
            </div>
            <button 
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
              Generate Pitch
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm h-full min-h-[400px] flex flex-col">
            <div className="p-4 border-bottom border-slate-100 flex justify-between items-center">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">AI Pitch</span>
              {result && (
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-all flex items-center gap-2 text-sm"
                >
                  {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>
            <div className="p-8 flex-1 overflow-auto">
              {result ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="markdown-body"
                >
                  <ReactMarkdown>{result}</ReactMarkdown>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                    <User size={32} />
                  </div>
                  <p className="text-center max-w-xs">Enter prospect details to craft a winning sales pitch.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
