import { useState } from 'react';
import LandingPage from './components/LandingPage';
import SIPCalculator from './components/SIPCalculator';
import XIRRCalculator from './components/XIRRCalculator';
import BuyVsRentCalculator from './components/BuyVsRentCalculator';
import GoalEMICalculator from './components/GoalEMICalculator';
import FDRDCalculator from './components/FDRDCalculator';
import TaxCalculator from './components/TaxCalculator';
import LearnAssets from './components/LearnAssets';
import PersonalFinance from './components/PersonalFinance';

export default function App() {
  const [activeTool, setActiveTool] = useState<'landing' | 'sip' | 'xirr' | 'buy-vs-rent' | 'goal-emi' | 'fd-rd' | 'tax' | 'learn-assets' | 'personal-finance'>('landing');

  return (
    <>
      {activeTool === 'landing' && <LandingPage onSelectTool={setActiveTool} />}
      {activeTool === 'sip' && <SIPCalculator onBack={() => setActiveTool('landing')} />}
      {activeTool === 'xirr' && <XIRRCalculator onBack={() => setActiveTool('landing')} />}
      {activeTool === 'buy-vs-rent' && <BuyVsRentCalculator onBack={() => setActiveTool('landing')} />}
      {activeTool === 'goal-emi' && <GoalEMICalculator onBack={() => setActiveTool('landing')} />}
      {activeTool === 'fd-rd' && <FDRDCalculator onBack={() => setActiveTool('landing')} />}
      {activeTool === 'tax' && <TaxCalculator onBack={() => setActiveTool('landing')} />}
      {activeTool === 'learn-assets' && <LearnAssets onBack={() => setActiveTool('landing')} />}
      {activeTool === 'personal-finance' && <PersonalFinance onBack={() => setActiveTool('landing')} />}
    </>
  );
}