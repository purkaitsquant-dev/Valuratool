import { motion } from 'motion/react';
import { TrendingUp, ArrowRight, BarChart3, Home, Target, PiggyBank, FileText, BookOpen, Wallet } from 'lucide-react';

interface LandingPageProps {
  onSelectTool: (tool: 'sip' | 'xirr' | 'buy-vs-rent' | 'goal-emi' | 'fd-rd' | 'tax' | 'learn-assets' | 'personal-finance') => void;
}

export default function LandingPage({ onSelectTool }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8 flex items-center justify-center">
      <div className="max-w-6xl mx-auto space-y-12 w-full">
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Financial Tools Hub
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Smart calculators to help you analyze, plan, and grow your wealth.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* SIP Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('sip')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-100 transition-colors">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">SIP Calculator</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Calculate your Systematic Investment Plan returns and get portfolio recommendations and strategies.
            </p>
            <div className="flex items-center text-emerald-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Goal & EMI Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('goal-emi')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-rose-100 transition-colors">
              <Target className="w-6 h-6 text-rose-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Goal & EMI</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Calculate EMIs for Home, Auto, or Personal goals and get strategies to offset interest through smart investments.
            </p>
            <div className="flex items-center text-rose-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* XIRR Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('xirr')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">XIRR Calculator</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Calculate the Extended Internal Rate of Return for irregular cash flows and investments.
            </p>
            <div className="flex items-center text-blue-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Buy vs Rent Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('buy-vs-rent')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-indigo-100 transition-colors">
              <Home className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Buy vs Rent</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Compare the long-term financial impact of buying a home versus renting and investing the difference.
            </p>
            <div className="flex items-center text-indigo-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* FD & RD Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('fd-rd')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-sky-100 transition-colors">
              <PiggyBank className="w-6 h-6 text-sky-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">FD & RD Calculator</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Calculate Fixed and Recurring Deposit returns and get insights on inflation and taxes.
            </p>
            <div className="flex items-center text-sky-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Tax Calculator Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('tax')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-teal-100 transition-colors">
              <FileText className="w-6 h-6 text-teal-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Tax Calculator</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Compare Old vs New Tax Regimes and get tax saving strategies.
            </p>
            <div className="flex items-center text-teal-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Learn Assets Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('learn-assets')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-fuchsia-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-fuchsia-100 transition-colors">
              <BookOpen className="w-6 h-6 text-fuchsia-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Learn Assets</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Explore asset classes like Stocks, Mutual Funds, and Bonds.
            </p>
            <div className="flex items-center text-fuchsia-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Personal Finance Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            onClick={() => onSelectTool('personal-finance')}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 cursor-pointer hover:shadow-md transition-all group flex flex-col"
          >
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-indigo-100 transition-colors">
              <Wallet className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Personal Finance</h2>
            <p className="text-slate-500 mb-6 text-sm flex-grow">
              Track your budget, get your Valura Discipline Score, and optimize your 50/30/20 split.
            </p>
            <div className="flex items-center text-indigo-600 font-medium text-sm mt-auto">
              Open Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
