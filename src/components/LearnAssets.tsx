import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, TrendingUp, Shield, Briefcase, Building, Send, MessageCircle, AlertCircle, Sparkles, Lightbulb } from 'lucide-react';

interface AssetClass {
  id: string;
  name: string;
  icon: any;
  color: string;
  bgColor: string;
  risk: string;
  return: string;
  description: string;
  example: string;
  valuraAction: string;
}

const ASSETS: AssetClass[] = [
  {
    id: 'stocks',
    name: 'Stocks (Equities)',
    icon: TrendingUp,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    risk: 'High',
    return: 'High (Historically 10-15% p.a.)',
    description: 'Stocks represent fractional ownership in a company. When you buy a stock, you become a shareholder. Your returns come from the company\'s growth (capital appreciation) and sometimes dividends.',
    example: 'Buying shares of Reliance Industries or Apple. If the company performs well and grows its profits, the share price typically goes up.',
    valuraAction: 'Access 100,000+ public investments including global and regional stocks via the Valura Marketplace.'
  },
  {
    id: 'mutual-funds',
    name: 'Mutual Funds',
    icon: Briefcase,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    risk: 'Medium to High',
    return: 'Medium to High (8-12% p.a.)',
    description: 'A mutual fund pools money from many investors to purchase a diversified portfolio of stocks, bonds, or other securities, managed by a professional fund manager.',
    example: 'Investing in a Nifty 50 Index Fund. Instead of buying 50 individual stocks, you buy one fund that holds all 50, instantly diversifying your risk.',
    valuraAction: 'Discover top-performing and Shariah-compliant mutual funds through the Valura Marketplace.'
  },
  {
    id: 'bonds',
    name: 'Bonds (Fixed Income)',
    icon: Shield,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    risk: 'Low to Medium',
    return: 'Low to Medium (5-8% p.a.)',
    description: 'Bonds are essentially loans you give to a government or corporation. In return, they promise to pay you regular interest over a set period and return your principal at maturity.',
    example: 'Buying a 10-year Government Bond (G-Sec) yielding 7%. You get guaranteed 7% interest every year, and your original money back after 10 years.',
    valuraAction: 'Invest in secure government and corporate bonds seamlessly via the Valura Marketplace.'
  },
  {
    id: 'structured-products',
    name: 'Structured Products',
    icon: Building,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    risk: 'Medium to High',
    return: 'Variable (Depends on structure)',
    description: 'These are pre-packaged investments that usually include a mix of a traditional asset (like a bond) and a derivative. They are designed to offer customized risk-return objectives, like principal protection with equity-linked upside.',
    example: 'A Market-Linked Debenture (MLD) that guarantees your principal back after 3 years, plus 80% of whatever the Nifty index gains in that time.',
    valuraAction: 'Explore Valura Exclusives for curated, high-yield structured products tailored to your goals.'
  },
  {
    id: 'private-markets',
    name: 'Private Markets (PE/VC)',
    icon: Sparkles,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    risk: 'Very High',
    return: 'Very High (Targeting 15-25%+ p.a.)',
    description: 'Investing in companies that are not publicly traded on a stock exchange. This includes Venture Capital (funding startups) and Private Equity (buying mature private companies). They are highly illiquid.',
    example: 'Investing in a Venture Capital fund that buys a 10% stake in a new AI startup. If the startup becomes the next big tech giant, returns can be massive, but it could also go to zero.',
    valuraAction: 'Gain access to curated Private Equity and Venture Capital opportunities via Valura Exclusives.'
  }
];

export default function LearnAssets({ onBack }: { onBack: () => void }) {
  const [selectedAssetId, setSelectedAssetId] = useState<string>(ASSETS[0].id);
  
  const selectedAsset = ASSETS.find(a => a.id === selectedAssetId)!;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-slate-800 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Hub
        </button>

        <header className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-fuchsia-600" />
            Learn & Invest with Valura
          </h1>
          <p className="text-slate-500 max-w-2xl">
            Explore 8 asset classes and seamlessly invest through Valura's Marketplace and Exclusives.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)] min-h-[600px]">
          
          {/* Left Sidebar: Asset List */}
          <div className="lg:col-span-4 flex flex-col gap-3 overflow-y-auto pr-2 pb-4">
            {ASSETS.map((asset) => {
              const Icon = asset.icon;
              const isSelected = selectedAssetId === asset.id;
              
              return (
                <motion.button
                  key={asset.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedAssetId(asset.id)}
                  className={`flex items-start gap-4 p-4 rounded-2xl border text-left transition-all ${
                    isSelected 
                      ? 'bg-white border-fuchsia-200 shadow-md ring-1 ring-fuchsia-100' 
                      : 'bg-white/50 border-slate-200 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${asset.bgColor}`}>
                    <Icon className={`w-6 h-6 ${asset.color}`} />
                  </div>
                  <div>
                    <h3 className={`font-bold ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                      {asset.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {asset.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Area: Details & Chat */}
          <div className="lg:col-span-8 flex flex-col gap-6 h-full">
            
            {/* Asset Details Card */}
            <motion.div 
              key={selectedAsset.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 shrink-0"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${selectedAsset.bgColor}`}>
                  <selectedAsset.icon className={`w-7 h-7 ${selectedAsset.color}`} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{selectedAsset.name}</h2>
                  <div className="flex gap-3 mt-1">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      Risk: {selectedAsset.risk}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                      Return: {selectedAsset.return}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">What is it?</h4>
                  <p className="text-slate-600 leading-relaxed">{selectedAsset.description}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500" /> Example
                  </h4>
                  <p className="text-slate-600 text-sm">{selectedAsset.example}</p>
                </div>

                <div className="pt-4 mt-4">
                  <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-5 text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
                    <div>
                      <h4 className="font-bold flex items-center gap-2 mb-1 text-fuchsia-400">
                        <Sparkles className="w-4 h-4" />
                        Valura Action
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{selectedAsset.valuraAction}</p>
                    </div>
                    <button className="shrink-0 bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm w-full md:w-auto">
                      Invest Now
                    </button>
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
