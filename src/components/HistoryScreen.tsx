import { useState } from 'react';
import { ArrowLeft, Clock, MapPin, ChevronDown, ChevronUp, Sun, Moon } from 'lucide-react';
import type { RiskCheck, ClimateCondition } from '../lib/risk';
import { CLIMATE_ICONS } from '../lib/risk';
import { useTheme } from '../lib/theme';

interface HistoryScreenProps {
  history: RiskCheck[];
  onBack: () => void;
}

const LEVEL_DOT = {
  Low: 'bg-emerald-500',
  Medium: 'bg-amber-500',
  High: 'bg-red-500',
};

const LEVEL_BADGE = {
  Low: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
  Medium: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
  High: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
};

export function HistoryScreen({ history, onBack }: HistoryScreenProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 card-shadow">
        <div className="max-w-2xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 -ml-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 active:bg-gray-100 transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Assessment History</h2>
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

      <div className="max-w-2xl mx-auto px-5 py-6">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <Clock className="w-8 h-8 text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-base font-medium text-gray-500 dark:text-gray-400">No risk checks yet</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Completed assessments will appear here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((check) => {
              const isExpanded = expandedId === check.id;
              const climateIcon = CLIMATE_ICONS[check.climateCondition as ClimateCondition];
              const ClimateIcon = climateIcon?.icon || Sun;

              return (
                <div
                  key={check.id}
                  className="bg-white dark:bg-surface-dark rounded-card card-shadow card-hover overflow-hidden"
                >
                  <button
                    onClick={() => toggleExpand(check.id)}
                    className="w-full flex items-center gap-3 p-4 text-left"
                  >
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${LEVEL_DOT[check.riskLevel]}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900 dark:text-white truncate">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                        {check.location}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                          {new Date(check.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                          {' · '}
                          {new Date(check.createdAt).toLocaleTimeString(undefined, {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 ${LEVEL_BADGE[check.riskLevel]}`}>
                      {check.riskLevel}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-0 border-t border-gray-50 dark:border-gray-700 slide-in">
                      <div className="pt-3 space-y-2.5">
                        <div className="flex items-center justify-between py-1.5">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Climate Condition</span>
                          <span className="flex items-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-300">
                            <ClimateIcon className={`w-3.5 h-3.5 ${climateIcon?.color || 'text-gray-500'}`} />
                            {check.climateCondition}
                          </span>
                        </div>
                        {check.childrenAffected !== null && (
                          <div className="flex items-center justify-between py-1.5">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Children Affected</span>
                            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{check.childrenAffected}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between py-1.5">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Risk Level</span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${LEVEL_BADGE[check.riskLevel]}`}>
                            {check.riskLevel}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
