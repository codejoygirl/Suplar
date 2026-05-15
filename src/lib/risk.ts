import { CloudRain, Waves, ThermometerSun, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type ClimateCondition = 'Normal' | 'Heavy Rain' | 'Flooding' | 'Extreme Heat';
export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface RiskResult {
  level: RiskLevel;
  color: string;
  bgColor: string;
  borderColor: string;
  badgeBg: string;
  badgeText: string;
  iconBg: string;
  message: string;
  clinicalInsights: string[];
  childNote: string;
}

export interface RiskCheck {
  id: string;
  location: string;
  climateCondition: ClimateCondition;
  riskLevel: RiskLevel;
  childrenAffected: number | null;
  createdAt: string;
}

export interface ClimateIcon {
  icon: LucideIcon;
  color: string;
  bg: string;
}

export const CLIMATE_ICONS: Record<ClimateCondition, ClimateIcon> = {
  Normal: { icon: Sun, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  'Heavy Rain': { icon: CloudRain, color: 'text-amber-600', bg: 'bg-amber-50' },
  Flooding: { icon: Waves, color: 'text-red-600', bg: 'bg-red-50' },
  'Extreme Heat': { icon: ThermometerSun, color: 'text-red-600', bg: 'bg-red-50' },
};

const RISK_MAP: Record<ClimateCondition, RiskResult> = {
  Normal: {
    level: 'Low',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
    iconBg: 'bg-emerald-100',
    message: 'Climate conditions are stable. Low risk of climate-related child illness.',
    clinicalInsights: [
      'No significant climate trigger detected',
      'Environmental conditions within normal range',
      'Routine health monitoring sufficient',
    ],
    childNote: 'Children are at normal risk. Continue standard health surveillance practices.',
  },
  'Heavy Rain': {
    level: 'Medium',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
    iconBg: 'bg-amber-100',
    message: 'Increased risk of waterborne diseases such as diarrhea and cholera in children.',
    clinicalInsights: [
      'Heavy rainfall detected — waterborne disease risk elevated',
      'Potential for diarrheal diseases and cholera outbreaks',
      'Water contamination risk in low-lying areas',
    ],
    childNote: 'Children under 5 are especially vulnerable to waterborne pathogens. Prioritize oral rehydration and water purification.',
  },
  Flooding: {
    level: 'High',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
    badgeBg: 'bg-red-100',
    badgeText: 'text-red-800',
    iconBg: 'bg-red-100',
    message: 'High risk of malaria, dehydration, or water contamination affecting children.',
    clinicalInsights: [
      'Flooding event — malaria vector breeding risk critical',
      'Water contamination and cholera risk extremely elevated',
      'Displacement-related health risks likely',
    ],
    childNote: 'Children face critical risk from malaria, waterborne disease, and displacement. Immediate preventive measures required.',
  },
  'Extreme Heat': {
    level: 'High',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
    badgeBg: 'bg-red-100',
    badgeText: 'text-red-800',
    iconBg: 'bg-red-100',
    message: 'High risk of dehydration and heatstroke affecting children.',
    clinicalInsights: [
      'Extreme heat event — dehydration risk critical',
      'Heatstroke and heat exhaustion likely in exposed populations',
      'Worsening of existing respiratory conditions',
    ],
    childNote: 'Children dehydrate faster than adults. Ensure immediate access to clean water and shade. Monitor for heat exhaustion symptoms.',
  },
};

export function analyzeRisk(condition: ClimateCondition): RiskResult {
  return RISK_MAP[condition];
}

export const RECOMMENDED_ACTIONS = [
  { id: 'a1', text: 'Monitor children for fever, vomiting, and diarrhea' },
  { id: 'a2', text: 'Ensure access to clean drinking water' },
  { id: 'a3', text: 'Distribute mosquito nets if flooding detected' },
  { id: 'a4', text: 'Refer severe cases to nearest health facility immediately' },
  { id: 'a5', text: 'Provide oral rehydration solution to at-risk children' },
  { id: 'a6', text: 'Document and report cases to district health authority' },
];

const STORAGE_KEY = 'suplar_history';

export function getLocalHistory(): RiskCheck[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLocalHistory(checks: RiskCheck[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checks));
}

export function addToLocalHistory(check: RiskCheck) {
  const history = getLocalHistory();
  history.unshift(check);
  if (history.length > 100) history.pop();
  saveLocalHistory(history);
}

export function getTodayCheckCount(): number {
  const history = getLocalHistory();
  const today = new Date().toDateString();
  return history.filter((c) => new Date(c.createdAt).toDateString() === today).length;
}

export function getHighRiskCount(): number {
  const history = getLocalHistory();
  const today = new Date().toDateString();
  return history.filter(
    (c) => (c.riskLevel === 'High') && new Date(c.createdAt).toDateString() === today
  ).length;
}
