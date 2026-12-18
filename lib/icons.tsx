import {
  Atom, Calculator, BookOpen, Brain, Briefcase, ChefHat, Clapperboard, Cpu, Drama, Dumbbell, FlaskConical,
  Globe, Landmark, Languages, Leaf, Microscope, Music, Palette, PenLine, Ruler, Sigma, Sparkles, Users,
  BookMarked, TrendingUp, Scale, type LucideIcon,
} from "lucide-react";

/*
 * Subject icons are named in subject.json. Importing them explicitly (rather
 * than the whole Lucide set) keeps the bundle small. Add a new name here if a
 * new subject needs an icon that isn't listed; unknown names fall back to a book.
 */
const ICONS: Record<string, LucideIcon> = {
  Atom, Calculator, BookOpen, Brain, Briefcase, ChefHat, Clapperboard, Cpu, Drama, Dumbbell, FlaskConical,
  Globe, Landmark, Languages, Leaf, Microscope, Music, Palette, PenLine, Ruler, Sigma, Sparkles, Users, TrendingUp, Scale,
};

export function SubjectIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? BookMarked;
  return <Icon className={className} aria-hidden="true" />;
}
