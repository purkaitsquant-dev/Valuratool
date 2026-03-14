import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Calculator, Sparkles, AlertCircle, TrendingDown, Lightbulb, CheckCircle2, FileText, ChevronDown, ChevronUp, Info } from 'lucide-react';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

const DeductionSlider = ({ label, value, max, onChange, step = 5000, tooltip }: any) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1.5 items-center">
      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
        {label}
        {tooltip && (
          <div className="group relative">
            <Info className="w-3.5 h-3.5 text-slate-400 cursor-help" />
            <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              {tooltip}
            </div>
          </div>
        )}
      </label>
      <span className="text-sm font-bold text-emerald-600">{formatCurrency(value)}</span>
    </div>
    <input
      type="range"
      min={0}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
    />
  </div>
);

export default function TaxCalculator({ onBack }: { onBack: () => void }) {
  const [income, setIncome] = useState<number>(1200000);
  const [showDetails, setShowDetails] = useState(true);
  
  const [deductions, setDeductions] = useState({
    sec80c: 150000,
    nps: 0,
    healthInsurance: 25000,
    homeLoanInterest: 0,
    hra: 0,
    other: 0
  });

  const { oldRegimeTax, newRegimeTax, recommendedRegime, taxSaved, totalDeductions } = useMemo(() => {
    // Calculate total valid deductions (applying standard limits for UI purposes, actual limits apply in tax filing)
    const totalDeds = 
      Math.min(deductions.sec80c, 150000) + 
      Math.min(deductions.nps, 50000) + 
      Math.min(deductions.healthInsurance, 100000) + 
      Math.min(deductions.homeLoanInterest, 200000) + 
      deductions.hra + 
      deductions.other;

    // --- Old Regime Calculation ---
    const oldStandardDeduction = 50000;
    let oldTaxableIncome = Math.max(0, income - oldStandardDeduction - totalDeds);
    let oldTax = 0;
    
    if (oldTaxableIncome > 250000) {
      if (oldTaxableIncome <= 500000) {
        oldTax = (oldTaxableIncome - 250000) * 0.05;
      } else if (oldTaxableIncome <= 1000000) {
        oldTax = 12500 + (oldTaxableIncome - 500000) * 0.20;
      } else {
        oldTax = 112500 + (oldTaxableIncome - 1000000) * 0.30;
      }
    }
    
    // Rebate 87A for Old Regime (up to 5L) with Marginal Relief
    if (oldTaxableIncome <= 500000) {
      oldTax = 0;
    } else {
      const excessIncome = oldTaxableIncome - 500000;
      if (oldTax > excessIncome) {
        oldTax = excessIncome; // Marginal relief
      }
    }
    // Health & Education Cess (4%)
    oldTax = oldTax * 1.04;

    // --- New Regime Calculation (FY 2024-25 / AY 2025-26 Budget Updates) ---
    const newStandardDeduction = 75000; // Updated in Budget 2024
    let newTaxableIncome = Math.max(0, income - newStandardDeduction);
    let newTax = 0;

    if (newTaxableIncome > 300000) {
      if (newTaxableIncome <= 700000) {
        newTax = (newTaxableIncome - 300000) * 0.05;
      } else if (newTaxableIncome <= 1000000) {
        newTax = 20000 + (newTaxableIncome - 700000) * 0.10;
      } else if (newTaxableIncome <= 1200000) {
        newTax = 50000 + (newTaxableIncome - 1000000) * 0.15;
      } else if (newTaxableIncome <= 1500000) {
        newTax = 80000 + (newTaxableIncome - 1200000) * 0.20;
      } else {
        newTax = 140000 + (newTaxableIncome - 1500000) * 0.30;
      }
    }
    
    // Rebate 87A for New Regime (up to 7L) with Marginal Relief
    if (newTaxableIncome <= 700000) {
      newTax = 0;
    } else {
      const excessIncome = newTaxableIncome - 700000;
      if (newTax > excessIncome) {
        newTax = excessIncome; // Marginal relief
      }
    }
    // Health & Education Cess (4%)
    newTax = newTax * 1.04;

    const recommended = oldTax < newTax ? 'Old Regime' : 'New Regime';
    const saved = Math.abs(oldTax - newTax);

    return {
      oldRegimeTax: Math.round(oldTax),
      newRegimeTax: Math.round(newTax),
      recommendedRegime: recommended,
      taxSaved: Math.round(saved),
      totalDeductions: totalDeds
    };
  }, [income, deductions]);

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
            <FileText className="w-8 h-8 text-emerald-600" />
            Income Tax Calculator
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Compare Old vs New Tax Regimes with detailed deductions and the latest FY 2024-25 rules.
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
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-slate-700">Annual Income (Gross)</label>
                    <span className="text-sm font-bold text-emerald-600">{formatCurrency(income)}</span>
                  </div>
                  <input
                    type="range"
                    min={300000}
                    max={5000000}
                    step={50000}
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button 
                    onClick={() => setShowDetails(!showDetails)}
                    className="flex items-center justify-between w-full text-left mb-4 group"
                  >
                    <div>
                      <h3 className="font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">Old Regime Deductions</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Total Claimed: {formatCurrency(totalDeductions)}</p>
                    </div>
                    {showDetails ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>

                  <AnimatePresence>
                    {showDetails && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden space-y-1"
                      >
                        <DeductionSlider 
                          label="Section 80C (EPF, ELSS, PPF)" 
                          value={deductions.sec80c} 
                          max={200000} 
                          onChange={(v: number) => setDeductions({...deductions, sec80c: v})}
                          tooltip="Max limit is ₹1.5L. Includes EPF, PPF, ELSS, Life Insurance, etc."
                        />
                        <DeductionSlider 
                          label="NPS - Sec 80CCD(1B)" 
                          value={deductions.nps} 
                          max={100000} 
                          onChange={(v: number) => setDeductions({...deductions, nps: v})}
                          tooltip="Additional deduction up to ₹50,000 for National Pension System."
                        />
                        <DeductionSlider 
                          label="Health Insurance (80D)" 
                          value={deductions.healthInsurance} 
                          max={100000} 
                          onChange={(v: number) => setDeductions({...deductions, healthInsurance: v})}
                          tooltip="Up to ₹25k for self/family, additional ₹50k for senior citizen parents."
                        />
                        <DeductionSlider 
                          label="Home Loan Interest (24b)" 
                          value={deductions.homeLoanInterest} 
                          max={300000} 
                          onChange={(v: number) => setDeductions({...deductions, homeLoanInterest: v})}
                          tooltip="Max ₹2L for self-occupied property interest."
                        />
                        <DeductionSlider 
                          label="HRA Exemption" 
                          value={deductions.hra} 
                          max={1000000} 
                          step={10000}
                          onChange={(v: number) => setDeductions({...deductions, hra: v})}
                          tooltip="House Rent Allowance exemption based on rent paid."
                        />
                        <DeductionSlider 
                          label="Other Deductions (LTA, 80G)" 
                          value={deductions.other} 
                          max={500000} 
                          step={10000}
                          onChange={(v: number) => setDeductions({...deductions, other: v})}
                          tooltip="Leave Travel Allowance, Donations (80G), Education Loan Interest (80E), etc."
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <span className="font-medium text-slate-700 block">Old Regime Tax</span>
                    <span className="text-xs text-slate-500">Includes ₹50k standard ded.</span>
                  </div>
                  <span className="font-bold text-slate-900">{formatCurrency(oldRegimeTax)}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div>
                    <span className="font-medium text-slate-700 block">New Regime Tax</span>
                    <span className="text-xs text-emerald-600 font-medium">FY 24-25 Rules (₹75k std ded.)</span>
                  </div>
                  <span className="font-bold text-slate-900">{formatCurrency(newRegimeTax)}</span>
                </div>
                
                <div className={`pt-3 border-t border-slate-100 flex justify-between items-center p-4 rounded-xl ${taxSaved > 0 ? 'bg-emerald-50 border border-emerald-100' : 'bg-slate-100'}`}>
                  <div>
                    <span className="block font-bold text-emerald-900">Better Option</span>
                    <span className="text-sm text-emerald-700">Save {formatCurrency(taxSaved)}</span>
                  </div>
                  <span className="text-xl font-black text-emerald-700">{recommendedRegime}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: AI Insights */}
          <div className="lg:col-span-7 space-y-6">
            {/* Visual Comparison */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
            >
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-slate-500" />
                Tax Comparison
              </h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">Old Regime</span>
                    <span className="font-bold text-slate-900">{formatCurrency(oldRegimeTax)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
                    <div 
                      className="bg-rose-500 h-4 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(5, (oldRegimeTax / Math.max(oldRegimeTax, newRegimeTax, 1)) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">New Regime</span>
                    <span className="font-bold text-slate-900">{formatCurrency(newRegimeTax)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-4 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(5, (newRegimeTax / Math.max(oldRegimeTax, newRegimeTax, 1)) * 100)}%` }}
                    />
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
