import { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './lib/theme';
import { LandingPage } from './components/LandingPage';
import { DashboardHome } from './components/DashboardHome';
import { RiskInputScreen } from './components/RiskInputScreen';
import { ResultScreen } from './components/ResultScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { supabase } from './lib/supabase';
import {
  analyzeRisk,
  getLocalHistory,
  addToLocalHistory,
  type ClimateCondition,
  type RiskResult,
  type RiskCheck,
} from './lib/risk';

type Screen = 'landing' | 'dashboard' | 'input' | 'result' | 'history';

function AppContent() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [result, setResult] = useState<RiskResult | null>(null);
  const [lastLocation, setLastLocation] = useState('');
  const [lastCondition, setLastCondition] = useState<ClimateCondition>('Normal');
  const [lastChildren, setLastChildren] = useState<number | null>(null);
  const [history, setHistory] = useState<RiskCheck[]>([]);

  useEffect(() => {
    setHistory(getLocalHistory());
  }, []);

  const handleAnalyze = useCallback(
    async (location: string, condition: ClimateCondition, childrenCount: number | null) => {
      const riskResult = analyzeRisk(condition);
      setResult(riskResult);
      setLastLocation(location);
      setLastCondition(condition);
      setLastChildren(childrenCount);

      const check: RiskCheck = {
        id: crypto.randomUUID(),
        location,
        climateCondition: condition,
        riskLevel: riskResult.level,
        childrenAffected: childrenCount,
        createdAt: new Date().toISOString(),
      };

      addToLocalHistory(check);
      setHistory(getLocalHistory());

      try {
        await supabase.from('risk_checks').insert({
          id: check.id,
          location: check.location,
          climate_condition: check.climateCondition,
          risk_level: check.riskLevel,
          children_affected: check.childrenAffected,
          created_at: check.createdAt,
        });
      } catch {
        // Offline or network error — data is already saved locally
      }

      setScreen('result');
    },
    []
  );

  return (
    <div className="relative min-h-screen">
      {screen === 'landing' && (
        <LandingPage
          onLaunchApp={() => setScreen('dashboard')}
          onViewDemo={() => {
            setLastLocation('Demo District');
            setLastCondition('Flooding');
            setLastChildren(24);
            const demoResult = analyzeRisk('Flooding');
            setResult(demoResult);
            setScreen('result');
          }}
        />
      )}
      {screen === 'dashboard' && (
        <DashboardHome
          onStartAssessment={() => setScreen('input')}
          onViewHistory={() => setScreen('history')}
          onGoHome={() => setScreen('landing')}
        />
      )}
      {screen === 'input' && (
        <RiskInputScreen
          onBack={() => setScreen('dashboard')}
          onAnalyze={handleAnalyze}
        />
      )}
      {screen === 'result' && result && (
        <ResultScreen
          result={result}
          location={lastLocation}
          condition={lastCondition}
          childrenAffected={lastChildren}
          onBack={() => setScreen('input')}
          onNewCheck={() => setScreen('input')}
        />
      )}
      {screen === 'history' && (
        <HistoryScreen
          history={history}
          onBack={() => setScreen('dashboard')}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
