import { Shield, Wifi, Bell, ClipboardCheck, AlertTriangle, Activity, ArrowRight, History, Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/theme';
import { getTodayCheckCount, getHighRiskCount } from '../lib/risk';

interface DashboardHomeProps {
  onStartAssessment: () => void;
  onViewHistory: () => void;
  onGoHome: () => void;
}

export function DashboardHome({ onStartAssessment, onViewHistory, onGoHome }: DashboardHomeProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const todayChecks = getTodayCheckCount();
  const highRiskAlerts = getHighRiskCount();
  const activeConditions = todayChecks > 0 ? Math.min(todayChecks, 4) : 0;

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 card-shadow">
        <div className="max-w-2xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onGoHome} className="p-1.5 -ml-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Back to home">
              <Shield className="w-5 h-5 text-medical-600 dark:text-medical-400" />
            </button>
            <div>
              <span className="text-base font-bold text-gray-900 dark:text-white">SUPLAR</span>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-none mt-0.5">Early Warning + Point-of-Care Support</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              <Wifi className="w-3 h-3" />
              Offline Ready
            </span>
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-500" />}
            </button>
            <button className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors relative">
              <Bell className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-5 py-6 space-y-5">
        {/* System Labels */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800">
            Early Warning System
          </span>
          <span className="text-[10px] font-semibold text-medical-700 dark:text-medical-400 bg-medical-50 dark:bg-medical-900/20 px-2.5 py-1 rounded-full border border-medical-200 dark:border-medical-800">
            Point-of-Care Decision Support
          </span>
        </div>

        {/* Dashboard Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white dark:bg-surface-dark rounded-card p-4 card-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-medical-50 dark:bg-medical-900/20 flex items-center justify-center">
                <ClipboardCheck className="w-4 h-4 text-medical-600 dark:text-medical-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{todayChecks}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Checks Today</p>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-card p-4 card-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-red-500 dark:text-red-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{highRiskAlerts}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">High Risk Alerts</p>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-card p-4 card-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
                <Activity className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{activeConditions}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Active Conditions</p>
          </div>
        </div>

        {/* Quick Action Card */}
        <div className="bg-white dark:bg-surface-dark rounded-card p-6 card-shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-medical-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Risk Assessment</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Evaluate climate-related child health risks</p>
            </div>
          </div>
          <button
            onClick={onStartAssessment}
            className="w-full py-3.5 bg-medical-600 hover:bg-medical-700 active:bg-medical-800 text-white text-base font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            Start New Risk Assessment
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* History Quick Access */}
        <button
          onClick={onViewHistory}
          className="w-full bg-white dark:bg-surface-dark rounded-card p-4 card-shadow card-hover flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
              <History className="w-4.5 h-4.5 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Assessment History</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">View past risk checks and reports</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
        </button>
      </div>
    </div>
  );
}
