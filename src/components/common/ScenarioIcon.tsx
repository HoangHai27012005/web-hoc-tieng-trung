import React from 'react';
import {
  Coffee,
  Hand,
  ShoppingBag,
  Utensils,
  TrainFront,
  Users,
  Car,
  Hotel,
  Shirt,
  MessageCircle,
  Sparkles,
  BookOpen,
  Compass,
  Store,
  Plane,
  Briefcase,
  GraduationCap,
  Heart,
  Home,
  Smartphone,
  Snowflake,
  Stethoscope,
  Sun,
} from 'lucide-react';

const EMOJI_MAP: Record<string, string> = {
  coffee: '☕',
  cupsoda: '🧋',
  hand: '👋',
  shoppingbag: '🛍️',
  utensils: '🍜',
  trainfront: '🚇',
  users: '👥',
  car: '🚗',
  hotel: '🏨',
  building: '🏨',
  building2: '🏨',
  shirt: '👕',
  messagecircle: '💬',
  sparkles: '✨',
  bookopen: '📖',
  compass: '🧭',
  store: '🏪',
  plane: '✈️',
  briefcase: '💼',
  graduationcap: '🎓',
  heart: '❤️',
  home: '🏠',
  smartphone: '📱',
  snowflake: '❄️',
  stethoscope: '🩺',
  sun: '☀️',
};

export function getScenarioEmoji(icon?: string): string {
  const raw = (icon ?? '').trim();
  if (!raw) {
    return '💬';
  }
  const key = raw.toLowerCase().replace(/[^a-z]/g, '');
  if (key && EMOJI_MAP[key]) {
    return EMOJI_MAP[key];
  }
  if (/^[a-zA-Z0-9_-]+$/.test(raw)) {
    return '💬';
  }
  return raw;
}

interface ScenarioIconProps {
  icon?: string;
  className?: string;
}

export const ScenarioIcon: React.FC<ScenarioIconProps> = ({ icon, className = 'w-6 h-6' }) => {
  const raw = (icon ?? '').trim();
  const key = raw.toLowerCase().replace(/[^a-z]/g, '');

  switch (key) {
    case 'coffee':
    case 'cupsoda':
      return <Coffee className={className} />;
    case 'hand':
      return <Hand className={className} />;
    case 'shoppingbag':
      return <ShoppingBag className={className} />;
    case 'utensils':
      return <Utensils className={className} />;
    case 'trainfront':
      return <TrainFront className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'hotel':
    case 'building':
    case 'building2':
      return <Hotel className={className} />;
    case 'shirt':
      return <Shirt className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'plane':
      return <Plane className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'bookopen':
      return <BookOpen className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'graduationcap':
      return <GraduationCap className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'snowflake':
      return <Snowflake className={className} />;
    case 'stethoscope':
      return <Stethoscope className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'messagecircle':
      return <MessageCircle className={className} />;
    default:
      if (!raw || /^[a-zA-Z0-9_-]+$/.test(raw)) {
        return <MessageCircle className={className} />;
      }
      return <span className="leading-none">{raw}</span>;
  }
};
