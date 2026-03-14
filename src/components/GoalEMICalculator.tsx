import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Target, Home, Car, Briefcase, GraduationCap, ArrowLeft, Calculator, Sparkles, AlertCircle, PieChart, TrendingUp, Lightbulb, CheckCircle2, Wallet, Percent } from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'];

const GOAL_TYPES = [
  { id: 'home', label: 'Home Loan', icon: Home, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  { id: 'auto', label: 'Auto Loan', icon: Car, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
  { id: 'education', label: 'Education', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { id: 'personal', label: 'Personal', icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
];

export default function GoalEMICalculator({ onBack }: { onBack: () => void }) {
  const [goalType, setGoalType] = useState('home');
  const [assetValue, setAssetValue] = useState<number>(5000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);

  const needsDownPayment = goalType === 'home' || goalType === 'auto';
  const actualLoanAmount = needsDownPayment ? assetValue * (1 - downPaymentPercent / 100) : assetValue;
  const downPaymentAmount = needsDownPayment ? assetValue * (downPaymentPercent / 100) : 0;

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const p = actualLoanAmount;
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;
    
    let emi = 0;
    if (r === 0) {
      emi = p / n;
    } else {
      emi = p * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
    }
    
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    return { emi, totalInterest, totalPayment };
  }, [actualLoanAmount, interestRate, tenureYears]);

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
            <Target className="w-8 h-8 text-rose-600" />
            Goal & EMI Calculator
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Calculate your EMIs for various goals and get AI strategies to offset interest through smart investments.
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
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <Calculator className="w-5 h-5 text-slate-500" />
                <h2 className="text-lg font-semibold">Loan Details</h2>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Goal Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {GOAL_TYPES.map((goal) => {
                      const Icon = goal.icon;
                      const isSelected = goalType === goal.id;
                      return (
                        <button
                          key={goal.id}
                          onClick={() => setGoalType(goal.id)}
                          className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                            isSelected 
                              ? `${goal.bg} ${goal.border} ring-1 ring-${goal.color.split('-')[1]}-500` 
                              : 'bg-white border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? goal.color : 'text-slate-400'}`} />
                          <span className={`text-sm font-medium ${isSelected ? 'text-slate-900' : 'text-slate-600'}`}>
                            {goal.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">
                      {goalType === 'home' ? 'Property Value' : goalType === 'auto' ? 'Vehicle Value' : 'Loan Amount'}
                    </label>
                    <span className="text-sm font-bold text-rose-600">{formatCurrency(assetValue)}</span>
                  </div>
                  <input 
                    type="range" 
                    min="50000" 
                    max="50000000" 
                    step="50000"
                    value={assetValue}
                    onChange={(e) => setAssetValue(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                  />
                </div>

                {needsDownPayment && (
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-sm font-medium text-slate-700">Down Payment</label>
                      <span className="text-sm font-bold text-rose-600">{downPaymentPercent}% ({formatCurrency(downPaymentAmount)})</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="90" 
                      step="1"
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Interest Rate (p.a)</label>
                    <span className="text-sm font-bold text-rose-600">{interestRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="24" 
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Tenure</label>
                    <span className="text-sm font-bold text-rose-600">{tenureYears} Years</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="30" 
                    step="1"
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-rose-50 rounded-2xl border border-rose-100 p-6 space-y-4"
            >
              <h3 className="text-sm font-semibold text-rose-800 uppercase tracking-wider">EMI Summary</h3>
              
              <div className="space-y-3">
                {needsDownPayment && (
                  <div className="flex justify-between items-center">
                    <span className="text-rose-700">Down Payment</span>
                    <span className="font-semibold text-slate-900">{formatCurrency(downPaymentAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-rose-700">Principal Amount</span>
                  <span className="font-semibold text-slate-900">{formatCurrency(actualLoanAmount)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-rose-700">Total Interest</span>
                  <span className="font-semibold text-rose-600">+{formatCurrency(totalInterest)}</span>
                </div>
                <div className="pt-3 border-t border-rose-200 flex justify-between items-center">
                  <span className="font-semibold text-rose-900">Total Payment</span>
                  <span className="text-lg font-bold text-rose-700">{formatCurrency(totalPayment)}</span>
                </div>
                <div className="pt-3 border-t border-rose-200 flex justify-between items-center bg-white p-3 rounded-xl shadow-sm">
                  <span className="font-bold text-slate-800">Monthly EMI</span>
                  <span className="text-xl font-black text-rose-600">{formatCurrency(emi)}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: AI Insights */}
          <div className="lg:col-span-7 space-y-6">
            {/* Visual Breakdown of Payment */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
            >
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-slate-500" />
                Payment Breakdown
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: 'Principal', value: actualLoanAmount },
                          { name: 'Interest', value: totalInterest }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                      >
                        <Cell fill="#10b981" />
                        <Cell fill="#f43f5e" />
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
                    <div className="w-3 h-3 rounded-full mt-1.5 shrink-0 bg-emerald-500" />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-900">Principal</span>
                        <span className="font-bold text-slate-700">{((actualLoanAmount / totalPayment) * 100).toFixed(1)}%</span>
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">The actual amount borrowed.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full mt-1.5 shrink-0 bg-rose-500" />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-900">Total Interest</span>
                        <span className="font-bold text-slate-700">{((totalInterest / totalPayment) * 100).toFixed(1)}%</span>
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">Extra amount paid to the bank.</p>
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
