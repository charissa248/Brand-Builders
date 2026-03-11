import React from 'react';
import { TrendingUp, Search, Loader2, Globe, Target, BarChart3, AlertCircle } from 'lucide-react';
import { analyzeMarket } from '../services/ai';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export default function MarketAnalysis() {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState('');
  const [formData, setFormData] = React.useState({
    industry: '',
    competitors: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const analysis = await analyzeMarket(formData.industry, formData.competitors);
      setResult(analysis || '');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Market Analysis</h1>
          <p className="text-slate-500 mt-1">Deep dive into industry trends and competitive landscapes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Industry</label>
              <input 
                required
                type="text"
                placeholder="e.g. Fintech, E-commerce"
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={formData.industry}
                onChange={e => setFormData({...formData, industry: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Key Competitors</label>
              <textarea 
                required
                placeholder="e.g. Stripe, Adyen, PayPal"
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all h-24 resize-none"
                value={formData.competitors}
                onChange={e => setFormData({...formData, competitors: e.target.value})}
              />
            </div>
            <button 
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <TrendingUp size={20} />}
              Run Analysis
            </button>
          </form>

          <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={20} className="text-indigo-300" />
              <h4 className="font-bold">Pro Tip</h4>
            </div>
            <p className="text-sm text-indigo-100 leading-relaxed">
              Include specific niche competitors to get more granular insights into your market position.
            </p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm min-h-[500px]">
            {result ? (
              <div className="p-8">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                  <div className="p-2 bg-indigo-50 rounded-lg">
                    <BarChart3 className="text-indigo-600" size={24} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Strategic Intelligence Report</h2>
                </div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="markdown-body"
                >
                  <ReactMarkdown>{result}</ReactMarkdown>
                </motion.div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-6 p-12">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-center"><Globe size={32} /></div>
                  <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-center"><Target size={32} /></div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-lg font-bold text-slate-600">No Analysis Generated</h3>
                  <p className="max-w-xs mx-auto">Enter your industry and competitors to generate a comprehensive market intelligence report.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
