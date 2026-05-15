import { Shield, CloudRain, Waves, ThermometerSun, Wifi, ArrowRight, CheckCircle, Activity, Heart, Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/theme';

interface LandingPageProps {
  onLaunchApp: () => void;
  onViewDemo: () => void;
}

export function LandingPage({ onLaunchApp, onViewDemo }: LandingPageProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 card-shadow">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-medical-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">SUPLAR</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              <Wifi className="w-3 h-3" />
              Offline-First Health System
            </span>
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-600" />}
            </button>
            <button
              onClick={onLaunchApp}
              className="px-5 py-2 bg-medical-600 hover:bg-medical-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Launch Tool
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <div className="bg-gradient-to-br from-medical-600 via-medical-700 to-medical-800 rounded-2xl p-8 sm:p-12 card-shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-medium text-medical-200 bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                Early Warning + Point-of-Care Support
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Climate-Health Risk Alerts for Frontline Care
            </h1>
            <p className="mt-4 text-base sm:text-lg text-medical-200 leading-relaxed">
              Helping health workers detect child disease risks caused by climate events in real time.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onLaunchApp}
                className="px-6 py-3.5 bg-white text-medical-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-md"
              >
                Check Health Risk
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onViewDemo}
                className="px-6 py-3.5 bg-white/15 text-white font-semibold rounded-xl hover:bg-white/25 transition-colors border border-white/20"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Climate Threats to Child Health</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Environmental conditions that increase disease risk for children</p>
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-surface-dark rounded-card p-6 card-shadow card-hover border-l-4 border-amber-400">
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center mb-4">
              <CloudRain className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5">Heavy Rain</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Increases waterborne diseases including diarrhea and cholera in children under 5.
            </p>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-card p-6 card-shadow card-hover border-l-4 border-red-400">
            <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-4">
              <Waves className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5">Flooding</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Triggers malaria outbreaks and water contamination, creating critical health emergencies.
            </p>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-card p-6 card-shadow card-hover border-l-4 border-orange-400">
            <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center mb-4">
              <ThermometerSun className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5">Extreme Heat</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Causes rapid dehydration and heatstroke in children, who are more vulnerable than adults.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-surface-dark rounded-card p-8 sm:p-10 card-shadow-md text-center max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-medical-50 dark:bg-medical-900/20 flex items-center justify-center mx-auto mb-5">
            <Shield className="w-7 h-7 text-medical-600 dark:text-medical-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Offline-First Clinical Decision Support</h2>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
            SUPLAR provides offline-first early warning and point-of-care decision support for climate-related child health risks. No internet required, no complex setup.
          </p>
        </div>
      </section>

      {/* Impact Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">Built for Impact</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-surface-dark rounded-card p-6 card-shadow card-hover text-center">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5">Low-Resource Regions</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Designed for areas with limited connectivity and infrastructure.</p>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-card p-6 card-shadow card-hover text-center">
            <div className="w-11 h-11 rounded-xl bg-medical-50 dark:bg-medical-900/20 flex items-center justify-center mx-auto mb-4">
              <Wifi className="w-6 h-6 text-medical-600 dark:text-medical-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5">Offline-First Architecture</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Works without internet. Data syncs automatically when connected.</p>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-card p-6 card-shadow card-hover text-center">
            <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-rose-500 dark:text-rose-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1.5">Child Health Protection</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Risk models specifically calibrated for child vulnerability.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-6 py-12 pb-20">
        <div className="bg-gradient-to-br from-medical-600 to-medical-800 rounded-2xl p-8 sm:p-10 card-shadow-lg text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.06),transparent_60%)]" />
          <div className="relative z-10">
            <Activity className="w-10 h-10 text-medical-200 mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Built for Climate-Vulnerable Communities
            </h2>
            <p className="text-medical-200 mb-8 max-w-lg mx-auto">
              Start protecting children with real-time climate-health risk assessments today.
            </p>
            <button
              onClick={onLaunchApp}
              className="px-8 py-4 bg-white text-medical-700 font-bold text-lg rounded-xl hover:bg-gray-50 transition-colors shadow-md inline-flex items-center gap-2"
            >
              Launch SUPLAR
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
