import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calculator, Sparkles, AlertCircle, PieChart, TrendingUp, Lightbulb, CheckCircle2, PiggyBank } from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

const COLORS = ['#3b82f6', '#10b981'];

export default function FDRDCalculator({ onBack }: { onBack: () => void }) {
  const [type, setType] = useState<'FD' | 'RD'>('FD');
  const [amount, setAmount] = useState<number>(100000);
  const [interestRate, setInterestRate] = useState<number>(7.0);
  const [tenureYears, setTenureYears] = useState<number>(5);

  const { investedAmount, maturityAmount, totalInterest } = useMemo(() => {
    let invested = 0;
    let maturity = 0;
    
    const r = interestRate / 100;
    const t = tenureYears;

    if (type === 'FD') {
      invested = amount;
      // Quarterly compounding is standard for FDs in India
      const n = 4;
      maturity = invested * Math.pow(1 + r / n, n * t);
    } else {
      // RD Calculation
      invested = amount * 12 * t;
      // Standard RD maturity formula (monthly compounding approximation)
      const monthlyRate = r / 12;
      const months = t * 12;
      // M = R * [(1+i)^n - 1] / i * (1+i)
      maturity = amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    }

    return {
      investedAmount: invested,
      maturityAmount: maturity,
      totalInterest: maturity - invested
    };
  }, [type, amount, interestRate, tenureYears]);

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
            <PiggyBank className="w-8 h-8 text-blue-600" />
            FD & RD Calculator
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Calculate your Fixed Deposit or Recurring Deposit returns and get AI-powered insights on inflation and taxes.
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
              <div className="flex p-1 bg-slate-100 rounded-lg">
                <button
                  onClick={() => { setType('FD'); setAmount(100000); }}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'FD' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Fixed Deposit (FD)
                </button>
                <button
                  onClick={() => { setType('RD'); setAmount(5000); }}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'RD' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Recurring Deposit (RD)
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-700">
                      {type === 'FD' ? 'Total Investment Amount' : 'Monthly Deposit Amount'}
                    </label>
                    <span className="text-sm font-bold text-blue-600">{formatCurrency(amount)}</span>
                  </div>
                  <input
                    type="range"
                    min={type === 'FD' ? 10000 : 500}
                    max={type === 'FD' ? 10000000 : 100000}
                    step={type === 'FD' ? 10000 : 500}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-700">Interest Rate (p.a)</label>
                    <span className="text-sm font-bold text-blue-600">{interestRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={12}
                    step={0.1}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-700">Tenure (Years)</label>
                    <span className="text-sm font-bold text-blue-600">{tenureYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Total Invested</span>
                  <span className="font-semibold text-slate-900">{formatCurrency(investedAmount)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Total Interest</span>
                  <span className="font-semibold text-emerald-600">+{formatCurrency(totalInterest)}</span>
                </div>
                <div className="pt-3 border-t border-slate-100 flex justify-between items-center bg-blue-50 p-3 rounded-xl">
                  <span className="font-bold text-blue-900">Maturity Amount</span>
                  <span className="text-xl font-black text-blue-700">{formatCurrency(maturityAmount)}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: AI Insights */}
          <div className="lg:col-span-7 space-y-6">
            {/* Visual Breakdown */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
            >
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-slate-500" />
                Investment Breakdown
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: 'Invested Amount', value: investedAmount },
                          { name: 'Total Interest', value: totalInterest }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                      >
                        <Cell fill="#3b82f6" />
                        <Cell fill="#10b981" />
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full mt-1.5 shrink-0 bg-blue-500" />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-900">Invested Amount</span>
                        <span className="font-bold text-slate-700">{((investedAmount / maturityAmount) * 100).toFixed(1)}%</span>
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">Your total contribution.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full mt-1.5 shrink-0 bg-emerald-500" />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-900">Total Interest</span>
                        <span className="font-bold text-slate-700">{((totalInterest / maturityAmount) * 100).toFixed(1)}%</span>
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">Guaranteed returns earned.</p>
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
