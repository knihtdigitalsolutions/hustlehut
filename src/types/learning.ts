export type HustleLevel = 'Foundational' | 'Survival' | 'Growth' | 'Stability';

export interface Milestone {
  id: string;
  label: string;
  achievementType: 'Financial' | 'Skill' | 'Mindset';
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'case-study' | 'interactive';
  isSurvivalGuide: boolean; // Highlights essential "first-step" content
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  description: string;
  instructor: string;
  level: HustleLevel;
  price: number;
  amberRating: number; // 1-5 Difficulty/Intensity
  impactScore: number; // 1-5 scale of how much this helps long-term stability
  tags: string[];
  modules: Module[];
  milestones: Milestone[]; // Positive outcomes the student will reach
}