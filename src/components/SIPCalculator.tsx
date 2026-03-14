import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, TrendingUp, PieChart, Info, Sparkles, AlertCircle, Lightbulb, RefreshCw, ArrowLeft } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

export default function SIPCalculator({ onBack }: { onBack: () => void }) {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(10000);
  const [expectedReturnRate, setExpectedReturnRate] = useState<number>(12);
  const [timePeriodYears, setTimePeriodYears] = useState<number>(10);
  const [stepUpPercentage, setStepUpPercentage] = useState<number>(10);

  const calculateSIP = () => {
    const monthlyRate = expectedReturnRate / 12 / 100;
    
    let totalInvested = 0;
    let currentValue = 0;
    let currentMonthlySIP = monthlyInvestment;
    const chartData = [];
    
    for (let year = 1; year <= timePeriodYears; year++) {
      for (let month = 1; month <= 12; month++) {
        currentValue = (currentValue + currentMonthlySIP) * (1 + monthlyRate);
        totalInvested += currentMonthlySIP;
      }
      
      chartData.push({
        year: `Year ${year}`,
        invested: Math.round(totalInvested),
        value: Math.round(currentValue),
      });
      
      // Apply step-up for the next year
      currentMonthlySIP = currentMonthlySIP * (1 + stepUpPercentage / 100);
    }

    const futureValue = currentValue;
    const estimatedReturns = futureValue - totalInvested;

    return { totalInvested, estimatedReturns, futureValue, chartData };
  };

  const { totalInvested, estimatedReturns, futureValue, chartData } = calculateSIP();

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'];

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
            <TrendingUp className="w-8 h-8 text-emerald-600" />
            SIP Calculator
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Plan your investments and visualize your wealth growth.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6"
            >
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <Calculator className="w-5 h-5 text-slate-500" />
                <h2 className="text-lg font-semibold">Investment Details</h2>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Monthly Investment</label>
                    <span className="text-sm font-bold text-emerald-600">{formatCurrency(monthlyInvestment)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="500" 
                    max="100000" 
                    step="500"
                    value={monthlyInvestment}
                    onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Expected Return Rate (p.a)</label>
                    <span className="text-sm font-bold text-emerald-600">{expectedReturnRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="30" 
                    step="0.5"
                    value={expectedReturnRate}
                    onChange={(e) => setExpectedReturnRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Time Period</label>
                    <span className="text-sm font-bold text-emerald-600">{timePeriodYears} Years</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="40" 
                    step="1"
                    value={timePeriodYears}
                    onChange={(e) => setTimePeriodYears(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Annual Step-Up (%)</label>
                    <span className="text-sm font-bold text-emerald-600">{stepUpPercentage}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="50" 
                    step="1"
                    value={stepUpPercentage}
                    onChange={(e) => setStepUpPercentage(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <p className="text-xs text-slate-500">Increase your SIP amount every year by this percentage.</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-emerald-50 rounded-2xl border border-emerald-100 p-6 space-y-4"
            >
              <h3 className="text-sm font-semibold text-emerald-800 uppercase tracking-wider">Investment Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700">Invested Amount</span>
                  <span className="font-semibold text-slate-900">{formatCurrency(totalInvested)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700">Est. Returns</span>
                  <span className="font-semibold text-emerald-600">+{formatCurrency(estimatedReturns)}</span>
                </div>
                <div className="pt-3 border-t border-emerald-200 flex justify-between items-center">
                  <span className="font-semibold text-emerald-900">Total Value</span>
                  <span className="text-xl font-bold text-emerald-700">{formatCurrency(futureValue)}</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
            >
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-slate-500" />
                Wealth Growth Projection
              </h2>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                      dx={-10}
                    />
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area type="monotone" dataKey="value" name="Total Value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                    <Area type="monotone" dataKey="invested" name="Amount Invested" stroke="#94a3b8" strokeWidth={3} fillOpacity={1} fill="url(#colorInvested)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
