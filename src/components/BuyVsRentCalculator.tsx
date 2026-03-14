import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Home, Building, TrendingUp, Info } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface BuyVsRentCalculatorProps {
  onBack: () => void;
}

export default function BuyVsRentCalculator({ onBack }: BuyVsRentCalculatorProps) {
  // Buy Inputs
  const [propertyValue, setPropertyValue] = useState<number>(5000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [loanInterestRate, setLoanInterestRate] = useState<number>(8.5);
  const [loanTenureYears, setLoanTenureYears] = useState<number>(20);
  const [propertyAppreciationRate, setPropertyAppreciationRate] = useState<number>(5);
  const [maintenancePercent, setMaintenancePercent] = useState<number>(1);
  const [propertyTaxPercent, setPropertyTaxPercent] = useState<number>(0.2);
  const [incomeTaxBracket, setIncomeTaxBracket] = useState<number>(30);
  const [buyingCostsPercent, setBuyingCostsPercent] = useState<number>(5); // Stamp duty, registration
  const [sellingCostsPercent, setSellingCostsPercent] = useState<number>(2); // Brokerage

  // Rent Inputs
  const [monthlyRent, setMonthlyRent] = useState<number>(20000);
  const [rentIncreaseRate, setRentIncreaseRate] = useState<number>(5);
  const [securityDepositMonths, setSecurityDepositMonths] = useState<number>(6);
  const [investmentReturnRate, setInvestmentReturnRate] = useState<number>(12);
  const [investmentTaxRate, setInvestmentTaxRate] = useState<number>(12.5); // LTCG rate

  const calculateData = useMemo(() => {
    const data = [];
    
    // Buying Initial Values
    const downPayment = propertyValue * (downPaymentPercent / 100);
    const buyingCosts = propertyValue * (buyingCostsPercent / 100);
    const initialBuyOutflow = downPayment + buyingCosts;
    const loanAmount = propertyValue - downPayment;
    
    // EMI Calculation
    const monthlyInterestRate = loanInterestRate / 12 / 100;
    const totalMonths = loanTenureYears * 12;
    const emi = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths)) / 
                (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);

    // Renting Initial Values
    const securityDeposit = monthlyRent * securityDepositMonths;
    let investmentPortfolio = initialBuyOutflow - securityDeposit;
    
    let currentPropertyValue = propertyValue;
    let currentOutstandingLoan = loanAmount;
    let currentMonthlyRent = monthlyRent;

    let totalEmiPaid = 0;
    let totalMaintenancePaid = 0;
    let totalPropertyTaxPaid = 0;
    let totalTaxSaved = 0;
    let totalRentPaid = 0;
    let totalInvestmentPrincipal = initialBuyOutflow - securityDeposit;

    for (let year = 1; year <= loanTenureYears; year++) {
      // Buy Year calculations
      let yearlyEmi = 0;
      let yearlyPrincipal = 0;
      let yearlyInterest = 0;

      for (let month = 1; month <= 12; month++) {
        const interestPayment = currentOutstandingLoan * monthlyInterestRate;
        const principalPayment = emi - interestPayment;
        currentOutstandingLoan -= principalPayment;
        
        yearlyEmi += emi;
        yearlyPrincipal += principalPayment;
        yearlyInterest += interestPayment;
      }

      totalEmiPaid += yearlyEmi;
      
      const yearlyMaintenance = currentPropertyValue * (maintenancePercent / 100);
      totalMaintenancePaid += yearlyMaintenance;
      
      const yearlyPropertyTax = currentPropertyValue * (propertyTaxPercent / 100);
      totalPropertyTaxPaid += yearlyPropertyTax;

      // Tax Savings (Indian Context: Max 2L interest, 1.5L principal)
      const interestTaxDeduction = Math.min(yearlyInterest, 200000);
      const principalTaxDeduction = Math.min(yearlyPrincipal, 150000);
      const yearlyTaxSaved = (interestTaxDeduction + principalTaxDeduction) * (incomeTaxBracket / 100);
      totalTaxSaved += yearlyTaxSaved;
      
      currentPropertyValue *= (1 + propertyAppreciationRate / 100);
      
      const sellingCost = currentPropertyValue * (sellingCostsPercent / 100);
      const buyNetWorth = currentPropertyValue - currentOutstandingLoan - sellingCost;

      // Rent Year calculations
      let yearlyRent = 0;
      let yearlyInvestmentAddition = 0;

      for (let month = 1; month <= 12; month++) {
        yearlyRent += currentMonthlyRent;
        
        // Monthly cashflow difference (Buy costs - Rent costs)
        // Buy costs this month = EMI + (Yearly Maintenance / 12) + (Yearly Property Tax / 12) - (Yearly Tax Saved / 12)
        const monthlyBuyCost = emi + (yearlyMaintenance / 12) + (yearlyPropertyTax / 12) - (yearlyTaxSaved / 12);
        const monthlySavings = monthlyBuyCost - currentMonthlyRent;
        
        // Add savings to investment portfolio and compound monthly
        investmentPortfolio += monthlySavings;
        investmentPortfolio *= (1 + (investmentReturnRate / 100) / 12);
        
        yearlyInvestmentAddition += monthlySavings;
        totalInvestmentPrincipal += monthlySavings;
      }

      totalRentPaid += yearlyRent;
      currentMonthlyRent *= (1 + rentIncreaseRate / 100);
      
      // Calculate post-tax investment portfolio value
      // Assuming Long Term Capital Gains (LTCG) tax on the profit
      const investmentProfit = Math.max(0, investmentPortfolio - totalInvestmentPrincipal);
      const investmentTax = investmentProfit * (investmentTaxRate / 100);
      const postTaxInvestmentPortfolio = investmentPortfolio - investmentTax;
      
      const rentNetWorth = postTaxInvestmentPortfolio + securityDeposit;

      data.push({
        year,
        buyNetWorth: Math.round(buyNetWorth),
        rentNetWorth: Math.round(rentNetWorth),
        propertyValue: Math.round(currentPropertyValue),
        outstandingLoan: Math.max(0, Math.round(currentOutstandingLoan)),
        investmentPortfolio: Math.round(postTaxInvestmentPortfolio),
        preTaxInvestmentPortfolio: Math.round(investmentPortfolio),
        investmentTax: Math.round(investmentTax)
      });
    }

    const finalBuyNetWorth = data[data.length - 1].buyNetWorth;
    const finalRentNetWorth = data[data.length - 1].rentNetWorth;
    const difference = Math.abs(finalBuyNetWorth - finalRentNetWorth);
    const winner: 'buy' | 'rent' = finalBuyNetWorth > finalRentNetWorth ? 'buy' : 'rent';

    return {
      data,
      summary: {
        finalBuyNetWorth,
        finalRentNetWorth,
        difference,
        winner,
        totalEmiPaid,
        totalMaintenancePaid,
        totalPropertyTaxPaid,
        totalTaxSaved,
        totalRentPaid,
        totalInvestmentPrincipal,
        finalInvestmentTax: data[data.length - 1].investmentTax,
        initialBuyOutflow,
        initialRentOutflow: securityDeposit,
      }
    };
  }, [
    propertyValue, downPaymentPercent, loanInterestRate, loanTenureYears,
    propertyAppreciationRate, maintenancePercent, buyingCostsPercent, sellingCostsPercent,
    monthlyRent, rentIncreaseRate, securityDepositMonths, investmentReturnRate,
    propertyTaxPercent, incomeTaxBracket, investmentTaxRate
  ]);

  const { data, summary } = calculateData;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-slate-200 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-slate-600" />
            </button>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Buy vs Rent Calculator
              </h1>
              <p className="text-slate-500">Compare the long-term financial impact of buying a home vs renting.</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
              
              {/* Buying Inputs */}
              <div>
                <h2 className="text-lg font-semibold flex items-center mb-4 text-emerald-700">
                  <Home className="w-5 h-5 mr-2" /> Buying Assumptions
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Property Value (₹)</label>
                    <input
                      type="number"
                      value={propertyValue}
                      onChange={(e) => setPropertyValue(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Down Payment (%)</label>
                      <input
                        type="number"
                        value={downPaymentPercent}
                        onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Loan Interest (%)</label>
                      <input
                        type="number"
                        value={loanInterestRate}
                        onChange={(e) => setLoanInterestRate(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Tenure (Years)</label>
                      <input
                        type="number"
                        value={loanTenureYears}
                        onChange={(e) => setLoanTenureYears(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Appreciation (%)</label>
                      <input
                        type="number"
                        value={propertyAppreciationRate}
                        onChange={(e) => setPropertyAppreciationRate(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Tax & Maintenance Inputs */}
              <div>
                <h2 className="text-lg font-semibold flex items-center mb-4 text-purple-700">
                  <TrendingUp className="w-5 h-5 mr-2" /> Tax & Maintenance
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Maintenance (%/yr)</label>
                      <input
                        type="number"
                        value={maintenancePercent}
                        onChange={(e) => setMaintenancePercent(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Property Tax (%/yr)</label>
                      <input
                        type="number"
                        value={propertyTaxPercent}
                        onChange={(e) => setPropertyTaxPercent(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Income Tax Bracket (%)</label>
                    <input
                      type="number"
                      value={incomeTaxBracket}
                      onChange={(e) => setIncomeTaxBracket(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                    />
                    <p className="text-xs text-slate-500 mt-1">Used for home loan tax benefits (Sec 24 & 80C)</p>
                  </div>
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Renting Inputs */}
              <div>
                <h2 className="text-lg font-semibold flex items-center mb-4 text-blue-700">
                  <Building className="w-5 h-5 mr-2" /> Renting Assumptions
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Monthly Rent (₹)</label>
                    <input
                      type="number"
                      value={monthlyRent}
                      onChange={(e) => setMonthlyRent(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Rent Increase (%)</label>
                      <input
                        type="number"
                        value={rentIncreaseRate}
                        onChange={(e) => setRentIncreaseRate(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Inv. Return (%/yr)</label>
                      <input
                        type="number"
                        value={investmentReturnRate}
                        onChange={(e) => setInvestmentReturnRate(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Investment Tax (LTCG %)</label>
                    <input
                      type="number"
                      value={investmentTaxRate}
                      onChange={(e) => setInvestmentTaxRate(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                    <p className="text-xs text-slate-500 mt-1">Tax applied on investment profits (e.g., 12.5% for equity)</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Winner Banner */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-6 border ${
                summary.winner === 'buy' 
                  ? 'bg-emerald-50 border-emerald-200' 
                  : 'bg-blue-50 border-blue-200'
              }`}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className={`text-xl font-bold ${summary.winner === 'buy' ? 'text-emerald-800' : 'text-blue-800'}`}>
                    {summary.winner === 'buy' ? 'Buying is better' : 'Renting is better'}
                  </h3>
                  <p className={`mt-1 ${summary.winner === 'buy' ? 'text-emerald-600' : 'text-blue-600'}`}>
                    By the end of {loanTenureYears} years, {summary.winner === 'buy' ? 'buying' : 'renting'} leaves you with a net worth higher by <strong>{formatCurrency(summary.difference)}</strong>.
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-500 mb-1">Final Net Worth</div>
                  <div className={`text-3xl font-bold ${summary.winner === 'buy' ? 'text-emerald-700' : 'text-blue-700'}`}>
                    {formatCurrency(summary.winner === 'buy' ? summary.finalBuyNetWorth : summary.finalRentNetWorth)}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold mb-6">Net Worth Progression</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis 
                      dataKey="year" 
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      tickFormatter={(value) => `Year ${value}`}
                    />
                    <YAxis 
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      tickFormatter={(value) => `₹${(value / 10000000).toFixed(1)}Cr`}
                    />
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      labelFormatter={(label) => `Year ${label}`}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend iconType="circle" />
                    <Line 
                      type="monotone" 
                      name="Buying Net Worth"
                      dataKey="buyNetWorth" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={false}
                      activeDot={{ r: 6 }}
                    />
                    <Line 
                      type="monotone" 
                      name="Renting Net Worth"
                      dataKey="rentNetWorth" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={false}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Detailed Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-semibold mb-4 text-emerald-700 flex items-center">
                  <Home className="w-5 h-5 mr-2" /> Buying Breakdown
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Initial Outflow</span>
                    <span className="font-medium">{formatCurrency(summary.initialBuyOutflow)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total EMI Paid</span>
                    <span className="font-medium">{formatCurrency(summary.totalEmiPaid)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Maintenance</span>
                    <span className="font-medium">{formatCurrency(summary.totalMaintenancePaid)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Property Tax</span>
                    <span className="font-medium">{formatCurrency(summary.totalPropertyTaxPaid)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Tax Saved (Loan Benefits)</span>
                    <span className="font-medium text-emerald-600">+{formatCurrency(summary.totalTaxSaved)}</span>
                  </div>
                  <hr className="border-slate-100 my-2" />
                  <div className="flex justify-between text-base font-semibold">
                    <span className="text-slate-700">Final Net Worth</span>
                    <span className="text-emerald-600">{formatCurrency(summary.finalBuyNetWorth)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-semibold mb-4 text-blue-700 flex items-center">
                  <Building className="w-5 h-5 mr-2" /> Renting Breakdown
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Initial Outflow (Deposit)</span>
                    <span className="font-medium">{formatCurrency(summary.initialRentOutflow)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Rent Paid</span>
                    <span className="font-medium">{formatCurrency(summary.totalRentPaid)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Invested (Principal)</span>
                    <span className="font-medium">{formatCurrency(summary.totalInvestmentPrincipal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Investment Tax Paid</span>
                    <span className="font-medium text-red-500">-{formatCurrency(summary.finalInvestmentTax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Final Investment Value (Post-Tax)</span>
                    <span className="font-medium">{formatCurrency(data[data.length - 1].investmentPortfolio)}</span>
                  </div>
                  <hr className="border-slate-100 my-2" />
                  <div className="flex justify-between text-base font-semibold">
                    <span className="text-slate-700">Final Net Worth</span>
                    <span className="text-blue-600">{formatCurrency(summary.finalRentNetWorth)}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
