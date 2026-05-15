import { useState } from 'react';
import { ArrowLeft, MapPin, CloudRain, Waves, ThermometerSun, Sun, Baby, ArrowRight, Moon, Sun as SunIcon } from 'lucide-react';
import type { ClimateCondition } from '../lib/risk';
import { CLIMATE_ICONS } from '../lib/risk';
import { useTheme } from '../lib/theme';

interface RiskInputScreenProps {
  onBack: () => void;
  onAnalyze: (location: string, condition: ClimateCondition, childrenCount: number | null) => void;
}

const CONDITIONS: { value: ClimateCondition; icon: typeof Sun; label: string }[] = [
  { value: 'Normal', icon: Sun, label: 'Normal' },
  { value: 'Heavy Rain', icon: CloudRain, label: 'Heavy Rain' },
  { value: 'Flooding', icon: Waves, label: 'Flooding' },
  { value: 'Extreme Heat', icon: ThermometerSun, label: 'Extreme Heat' },
];

export function RiskInputScreen({ onBack, onAnalyze }: RiskInputScreenProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [location, setLocation] = useState('');
  const [condition, setCondition] = useState<ClimateCondition>('Normal');
  const [childrenCount, setChildrenCount] = useState('');

  const handleSubmit = () => {
    if (!location.trim()) return;
    const count = childrenCount.trim() ? parseInt(childrenCount, 10) : null;
    onAnalyze(location.trim(), condition, count);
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
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">New Risk Assessment</h2>
          </div>
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <SunIcon className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-500" />}
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-5 py-6 space-y-5">
        {/* Location Card */}
        <div className="bg-white dark:bg-surface-dark rounded-card p-5 card-shadow">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
            <div className="w-7 h-7 rounded-lg bg-medical-50 dark:bg-medical-900/20 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-medical-600 dark:text-medical-400" />
            </div>
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter city or community name"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-shadow text-sm"
          />
        </div>

        {/* Climate Condition Card */}
        <div className="bg-white dark:bg-surface-dark rounded-card p-5 card-shadow">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
            <div className="w-7 h-7 rounded-lg bg-medical-50 dark:bg-medical-900/20 flex items-center justify-center">
              <CloudRain className="w-4 h-4 text-medical-600 dark:text-medical-400" />
            </div>
            Climate Condition
          </label>
          <div className="grid grid-cols-2 gap-3">
            {CONDITIONS.map(({ value, icon: CondIcon, label }) => {
              const climateConfig = CLIMATE_ICONS[value];
              const isSelected = condition === value;
              return (
                <button
                  key={value}
                  onClick={() => setCondition(value)}
                  className={`py-3.5 px-4 rounded-xl text-left transition-all duration-150 border-2 ${
                    isSelected
                      ? 'border-medical-500 bg-medical-50 dark:bg-medical-900/20'
                      : 'border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <CondIcon className={`w-5 h-5 ${isSelected ? 'text-medical-600 dark:text-medical-400' : climateConfig.color}`} />
                    <span className={`text-sm font-medium ${isSelected ? 'text-medical-700 dark:text-medical-300' : 'text-gray-600 dark:text-gray-400'}`}>
                      {label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Children Affected Card */}
        <div className="bg-white dark:bg-surface-dark rounded-card p-5 card-shadow">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
            <div className="w-7 h-7 rounded-lg bg-medical-50 dark:bg-medical-900/20 flex items-center justify-center">
              <Baby className="w-4 h-4 text-medical-600 dark:text-medical-400" />
            </div>
            Children Affected
            <span className="text-gray-400 dark:text-gray-500 font-normal text-xs">(optional)</span>
          </label>
          <input
            type="number"
            min="0"
            value={childrenCount}
            onChange={(e) => setChildrenCount(e.target.value)}
            placeholder="Number of children"
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-shadow text-sm"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!location.trim()}
          className="w-full py-4 bg-medical-600 hover:bg-medical-700 active:bg-medical-800 disabled:bg-gray-200 dark:disabled:bg-gray-700 disabled:text-gray-400 text-white text-base font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-150 flex items-center justify-center gap-2"
        >
          Analyze Risk
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
