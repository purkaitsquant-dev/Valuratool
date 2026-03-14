import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Wallet, PieChart, TrendingUp, AlertCircle, Sparkles, Target, Activity } from 'lucide-react';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

const BudgetSlider = ({ label, value, max, onChange, colorClass }: any) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2 items-center">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <span className={`text-sm font-bold ${colorClass}`}>{formatCurrency(value)}</span>
    </div>
    <input
      type="range"
      min={0}
      max={max}
      step={1000}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className={`w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer ${colorClass.replace('text-', 'accent-')}`}
    />
  </div>
);

export default function PersonalFinance({ onBack }: { onBack: () => void }) {
  const [income, setIncome] = useState<number>(100000);
  const [needs, setNeeds] = useState<number>(50000);
  const [wants, setWants] = useState<number>(30000);

  const savings = Math.max(0, income - needs - wants);
  
  const { needsPercent, wantsPercent, savingsPercent, disciplineScore } = useMemo(() => {
    const nPct = Math.round((needs / income) * 100) || 0;
    const wPct = Math.round((wants / income) * 100) || 0;
    const sPct = Math.round((savings / income) * 100) || 0;
    
    // Valura Discipline Score Logic (Simplified)
    let score = 50; 
    if (sPct >= 20) score += 25;
    else if (sPct > 10) score += 10;
    else score -= 15;
    
    if (nPct <= 50) score += 15;
    else score -= Math.min(20, (nPct - 50));
    
    if (wPct <= 30) score += 10;
    else score -= Math.min(20, (wPct - 30));
    
    score = Math.max(0, Math.min(100, score));

    return { needsPercent: nPct, wantsPercent: wPct, savingsPercent: sPct, disciplineScore: score };
  }, [income, needs, wants, savings]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-slate-800 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Hub
        </button>

        <header className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 flex items-center justify-center gap-3">
            <Wallet className="w-8 h-8 text-indigo-600" />
            Personal Finance & Budgeting
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Track your budget using the 50/30/20 rule, discover your Valura Discipline Score, and get AI recommendations to grow your wealth.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-2"
            >
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-indigo-500" />
                Monthly Cash Flow
              </h2>
              
              <BudgetSlider 
                label="Monthly Income (After Tax)" 
                value={income} 
                max={1000000} 
                onChange={setIncome}
                colorClass="text-indigo-600"
              />
              
              <div className="pt-4 border-t border-slate-100">
                <BudgetSlider 
                  label="Needs (Rent, Groceries, Bills)" 
                  value={needs} 
                  max={income} 
                  onChange={(v: number) => setNeeds(Math.min(v, income))}
                  colorClass="text-rose-500"
                />
                
                <BudgetSlider 
                  label="Wants (Dining, Entertainment)" 
                  value={wants} 
                  max={income - needs} 
                  onChange={(v: number) => setWants(Math.min(v, income - needs))}
                  colorClass="text-amber-500"
                />
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex justify-between items-center mt-6">
                <div>
                  <span className="text-sm font-semibold text-emerald-800 block">Available for Savings</span>
                  <span className="text-xs text-emerald-600">To invest via Valura Marketplace</span>
                </div>
                <span className="text-xl font-bold text-emerald-700">{formatCurrency(savings)}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Insights & Score */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Discipline Score & 50/30/20 Breakdown */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Discipline Score */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500" />
                <Activity className="w-8 h-8 text-indigo-500 mb-3" />
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Valura Discipline Score</h3>
                <div className="text-5xl font-black text-slate-900 mb-2">
                  {disciplineScore}
                  <span className="text-2xl text-slate-400 font-bold">/100</span>
                </div>
                <p className="text-sm text-slate-500">
                  {disciplineScore >= 80 ? 'Excellent financial habits!' : disciplineScore >= 50 ? 'Good, but room to optimize.' : 'Needs immediate attention.'}
                </p>
              </div>

              {/* 50/30/20 Breakdown */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Target className="w-4 h-4 text-slate-500" />
                  50/30/20 Rule Check
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-rose-600">Needs ({needsPercent}%)</span>
                      <span className="text-slate-500">Target: 50%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className={`h-2 rounded-full ${needsPercent > 50 ? 'bg-red-500' : 'bg-rose-400'}`} style={{ width: `${Math.min(100, needsPercent)}%` }} />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-amber-600">Wants ({wantsPercent}%)</span>
                      <span className="text-slate-500">Target: 30%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className={`h-2 rounded-full ${wantsPercent > 30 ? 'bg-orange-500' : 'bg-amber-400'}`} style={{ width: `${Math.min(100, wantsPercent)}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-emerald-600">Savings ({savingsPercent}%)</span>
                      <span className="text-slate-500">Target: 20%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className={`h-2 rounded-full ${savingsPercent < 20 ? 'bg-emerald-300' : 'bg-emerald-500'}`} style={{ width: `${Math.min(100, savingsPercent)}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
