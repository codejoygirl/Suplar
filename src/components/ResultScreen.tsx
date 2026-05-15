import { useState } from 'react';
import { ArrowLeft, AlertTriangle, CheckCircle, AlertCircle, Heart, MapPin, Clock, Save, RotateCcw, FileDown, Moon, Sun } from 'lucide-react';
import type { RiskResult, ClimateCondition } from '../lib/risk';
import { RECOMMENDED_ACTIONS, CLIMATE_ICONS } from '../lib/risk';
import { useTheme } from '../lib/theme';

interface ResultScreenProps {
  result: RiskResult;
  location: string;
  condition: ClimateCondition;
  childrenAffected: number | null;
  onBack: () => void;
  onNewCheck: () => void;
}

const LEVEL_CONFIG = {
  Low: {
    icon: CheckCircle,
    ring: 'ring-emerald-200 dark:ring-emerald-800',
    dot: 'bg-emerald-500',
    pulse: '',
  },
  Medium: {
    icon: AlertCircle,
    ring: 'ring-amber-200 dark:ring-amber-800',
    dot: 'bg-amber-500',
    pulse: '',
  },
  High: {
    icon: AlertTriangle,
    ring: 'ring-red-200 dark:ring-red-800',
    dot: 'bg-red-500',
    pulse: 'animate-pulse',
  },
};

export function ResultScreen({ result, location, condition, childrenAffected, onBack, onNewCheck }: ResultScreenProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const config = LEVEL_CONFIG[result.level];
  const Icon = config.icon;
  const climateIcon = CLIMATE_ICONS[condition];
  const ClimateIcon = climateIcon.icon;
  const [checkedActions, setCheckedActions] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState(false);

  const toggleAction = (id: string) => {
    setCheckedActions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const timestamp = new Date().toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 card-shadow">
        <div className="max-w-2xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 -ml-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 active:bg-gray-100 transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Risk Assessment Report</h2>
          </div>
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-500" />}
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-5 py-6 space-y-4 fade-in-up">
        {/* System Labels */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800">
            Early Warning System Output
          </span>
          <span className="text-[10px] font-semibold text-medical-700 dark:text-medical-400 bg-medical-50 dark:bg-medical-900/20 px-2.5 py-1 rounded-full border border-medical-200 dark:border-medical-800">
            Point-of-Care Decision Support View
          </span>
        </div>

        {/* Risk Summary Hero Card */}
        <div className={`${result.bgColor} dark:bg-opacity-10 ${result.borderColor} dark:border-opacity-30 border-2 rounded-card p-5 card-shadow-md`}>
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-4 h-4 rounded-full ${config.pulse} ${config.dot} ring-4 ${config.ring}`} />
            <span className={`text-sm font-bold px-3 py-1 rounded-full ${result.badgeBg} dark:bg-opacity-20 ${result.badgeText}`}>
              {result.level.toUpperCase()} RISK
            </span>
          </div>
          <div className="flex items-start gap-3">
            <Icon className={`w-6 h-6 mt-0.5 flex-shrink-0 ${result.color}`} />
            <p className={`text-base font-medium leading-relaxed ${result.color}`}>{result.message}</p>
          </div>
        </div>

        {/* Clinical Insight Panel */}
        <div className="bg-white dark:bg-surface-dark rounded-card p-5 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-medical-50 dark:bg-medical-900/20 flex items-center justify-center">
              <AlertCircle className="w-4 h-4 text-medical-600 dark:text-medical-400" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Clinical Insights</h3>
          </div>
          <ul className="space-y-2.5">
            {result.clinicalInsights.map((insight, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-medical-400 dark:bg-medical-500 mt-1.5 flex-shrink-0" />
                {insight}
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-start gap-2">
              <Heart className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{result.childNote}</p>
            </div>
          </div>
        </div>

        {/* Recommended Actions Panel */}
        <div className="bg-white dark:bg-surface-dark rounded-card p-5 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recommended Actions</h3>
          </div>
          <div className="space-y-1">
            {RECOMMENDED_ACTIONS.map((action) => (
              <button
                key={action.id}
                onClick={() => toggleAction(action.id)}
                className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
              >
                <div className={`w-5 h-5 rounded-md border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                  checkedActions.has(action.id)
                    ? 'bg-emerald-500 border-emerald-500'
                    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'
                }`}>
                  {checkedActions.has(action.id) && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={`text-sm leading-relaxed ${checkedActions.has(action.id) ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-700 dark:text-gray-300'}`}>
                  {action.text}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Context Panel */}
        <div className="bg-white dark:bg-surface-dark rounded-card p-5 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Assessment Context</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700">
              <span className="text-sm text-gray-500 dark:text-gray-400">Location</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{location}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700">
              <span className="text-sm text-gray-500 dark:text-gray-400">Climate Condition</span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-gray-900 dark:text-white">
                <ClimateIcon className={`w-4 h-4 ${climateIcon.color}`} />
                {condition}
              </span>
            </div>
            {childrenAffected !== null && (
              <div className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700">
                <span className="text-sm text-gray-500 dark:text-gray-400">Children Affected</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{childrenAffected}</span>
              </div>
            )}
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">Timestamp</span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-gray-900 dark:text-white">
                <Clock className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
                {timestamp}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-1">
          <button
            onClick={handleSave}
            className={`w-full py-3.5 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 ${
              saved
                ? 'bg-emerald-600 text-white'
                : 'bg-medical-600 hover:bg-medical-700 text-white'
            }`}
          >
            <Save className="w-4 h-4" />
            {saved ? 'Case Saved' : 'Save Case'}
          </button>
          <button
            onClick={onNewCheck}
            className="w-full py-3.5 bg-white dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border border-gray-200 dark:border-gray-700 transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            New Assessment
          </button>
          <button
            className="w-full py-3.5 bg-white dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 font-semibold rounded-xl border border-gray-200 dark:border-gray-700 transition-colors flex items-center justify-center gap-2"
          >
            <FileDown className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>
    </div>
  );
}
