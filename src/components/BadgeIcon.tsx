import {
  Award,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  GraduationCap,
  Layers,
  Sparkles,
  Stethoscope,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import type { BadgeIconName, BadgeTierLevel } from '../types/platform';

export interface TierStyle {
  label: string;
  iconBg: string;
  iconText: string;
  cardBorder: string;
  accentText: string;
  stepActive: string;
  barColor: string;
}

export const TIER_STYLES: Record<BadgeTierLevel, TierStyle> = {
  bronze: {
    label: 'Bronze',
    iconBg: 'bg-amber-100/80',
    iconText: 'text-amber-800',
    cardBorder: 'border-amber-300/70',
    accentText: 'text-amber-800',
    stepActive: 'bg-amber-600 text-white border-amber-600',
    barColor: '#B45309',
  },
  silver: {
    label: 'Silber',
    iconBg: 'bg-slate-200/80',
    iconText: 'text-slate-700',
    cardBorder: 'border-slate-300',
    accentText: 'text-slate-700',
    stepActive: 'bg-slate-600 text-white border-slate-600',
    barColor: '#475569',
  },
  gold: {
    label: 'Gold',
    iconBg: 'bg-yellow-100',
    iconText: 'text-yellow-800',
    cardBorder: 'border-yellow-400/70',
    accentText: 'text-yellow-800',
    stepActive: 'bg-yellow-600 text-white border-yellow-600',
    barColor: '#CA8A04',
  },
  platinum: {
    label: 'Platin',
    iconBg: 'bg-[#EBF4FB]',
    iconText: 'text-[#005A9C]',
    cardBorder: 'border-[#005A9C]/50',
    accentText: 'text-[#005A9C]',
    stepActive: 'bg-[#005A9C] text-white border-[#005A9C]',
    barColor: '#005A9C',
  },
};

export function BadgeIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: BadgeIconName;
  className?: string;
}) {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'calendar':
      return <Calendar className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'stethoscope':
      return <Stethoscope className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'graduation':
      return <GraduationCap className={className} />;
    case 'check':
      return <CheckCircle2 className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'clipboard':
      return <ClipboardCheck className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'brain':
      return <Brain className={className} />;
  }
}
