import {
  CheckCircle2,
  Compass,
  Globe2,
  Info,
  Lightbulb,
  MapPin,
  Navigation,
  Search,
  Sparkles,
  Store,
  type LucideIcon,
} from 'lucide-react';

/** One icon per discovery word, so the word reads with a mark beside it. */
export const LABEL_ICONS: Record<string, LucideIcon> = {
  discover: Compass,
  understand: Search,
  choose: CheckCircle2,
  act: Navigation,
  'new-places': MapPin,
  'nearby-services': Store,
  'different-experiences': Sparkles,
  'smarter-choices': Lightbulb,
  'clearer-details': Info,
  'world-around-you': Globe2,
};

export const labelIcon = (id: string): LucideIcon => LABEL_ICONS[id] ?? Compass;
