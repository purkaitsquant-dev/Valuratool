import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Trash2, BarChart3, Sparkles, AlertCircle, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { calculateXIRR } from '../utils/xirr';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

interface Transaction {
  id: string;
  date: string;
  amount: number;
}

export default function XIRRCalculator({ onBack }: { onBack: () => void }) {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', date: new Date(new Date().setFullYear(new Date().getFullYear() - 1)).toISOString().split('T')[0], amount: -100000 },
    { id: '2', date: new Date().toISOString().split('T')[0], amount: 115000 },
  ]);

  const addTransaction = () => {
    setTransactions([
      ...transactions,
      { id: Math.random().toString(36).substring(7), date: new Date().toISOString().split('T')[0], amount: 0 }
    ]);
  };

  const removeTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const updateTransaction = (id: string, field: keyof Transaction, value: string | number) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  const { xirrValue, isValid, chartData } = useMemo(() => {
    const validTransactions = transactions.filter(t => t.date && !isNaN(t.amount) && t.amount !== 0);
    
    const hasPositive = validTransactions.some(t => t.amount > 0);
    const hasNegative = validTransactions.some(t => t.amount < 0);
    const isValid = validTransactions.length >= 2 && hasPositive && hasNegative;

    let xirrValue = 0;
    if (isValid) {
      const cashFlows = validTransactions.map(t => ({
        date: new Date(t.date),
        amount: t.amount
      }));
      xirrValue = calculateXIRR(cashFlows) * 100; // Convert to percentage
    }

    const chartData = validTransactions
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map(t => ({
        date: t.date,
        amount: t.amount,
        type: t.amount < 0 ? 'Investment' : 'Withdrawal/Value'
      }));

    return { xirrValue, isValid, chartData };
  }, [transactions]);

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
            <BarChart3 className="w-8 h-8 text-blue-600" />
            XIRR Calculator
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Calculate the true annualized return of your investments with irregular cash flows.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  Cash Flows
                </h2>
                <button 
                  onClick={addTransaction}
                  className="text-sm flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium bg-blue-50 px-3 py-1.5 rounded-lg"
                >
                  <Plus className="w-4 h-4" /> Add Row
                </button>
              </div>

              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {transactions.map((t, index) => (
                  <div key={t.id} className="flex gap-3 items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex-1 space-y-1">
                      <label className="text-xs font-medium text-slate-500">Date</label>
                      <input 
                        type="date" 
                        value={t.date}
                        onChange={(e) => updateTransaction(t.id, 'date', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <label className="text-xs font-medium text-slate-500">Amount (₹)</label>
                      <input 
                        type="number" 
                        value={t.amount || ''}
                        onChange={(e) => updateTransaction(t.id, 'amount', parseFloat(e.target.value))}
                        placeholder="-10000 or 15000"
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button 
                      onClick={() => removeTransaction(t.id)}
                      disabled={transactions.length <= 2}
                      className="mt-5 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg flex gap-2">
                <Info className="w-4 h-4 shrink-0 text-blue-500" />
                <p>Use <strong>negative values</strong> for investments (cash outflow) and <strong>positive values</strong> for withdrawals or current portfolio value (cash inflow).</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={`rounded-2xl border p-6 space-y-2 text-center ${isValid ? 'bg-blue-50 border-blue-100' : 'bg-slate-50 border-slate-200'}`}
            >
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Calculated XIRR</h3>
              {isValid ? (
                <div className="text-4xl font-bold text-blue-700">
                  {xirrValue.toFixed(2)}%
                </div>
              ) : (
                <div className="text-lg font-medium text-slate-400">
                  Needs valid cash flows
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column: Charts & AI Analysis */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
            >
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-slate-500" />
                Cash Flow Visualization
              </h2>
              <div className="h-[300px] w-full">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#64748b', fontSize: 12 }}
                          tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                          dx={-10}
                        />
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: '#f1f5f9' }}
                      />
                      <ReferenceLine y={0} stroke="#cbd5e1" />
                        <Bar dataKey="amount" radius={[4, 4, 4, 4]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.amount < 0 ? '#ef4444' : '#10b981'} />
                          ))}
                        </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    Add transactions to see visualization
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
