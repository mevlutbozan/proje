export type ChallengeType = "checkbox" | "water" | "reading" | "workout" | "diet" | "alcohol" | "custom";

export interface Challenge {
  id: string;
  name: string;
  description: string;
  reward: string;
  startDate: string;
  createdAt: string;
  type: ChallengeType;
  targetValue?: number;
  unit?: string;
}

export interface ChallengeProgress {
  challengeId: string;
  completed: boolean;
  currentValue?: number;
}

export interface DailyLog {
  date: string;
  completedChallenges: string[];
  progress?: ChallengeProgress[];
}

export interface UserProfile {
  displayName: string;
  avatarUri?: string;
}

export interface AppData {
  challenges: Challenge[];
  dailyLogs: DailyLog[];
  profile: UserProfile;
}

export const DEFAULT_CHALLENGES: Omit<Challenge, "id" | "startDate" | "createdAt">[] = [
  {
    name: "45-minute workout",
    description: "Complete a 45-minute workout each day",
    reward: "New workout gear",
    type: "workout",
    targetValue: 45,
    unit: "min",
  },
  {
    name: "Drink 3L of water",
    description: "Stay hydrated with at least 3 liters of water",
    reward: "Spa day",
    type: "water",
    targetValue: 3000,
    unit: "ml",
  },
  {
    name: "Read 10 pages",
    description: "Read at least 10 pages of a non-fiction book",
    reward: "New book",
    type: "reading",
    targetValue: 10,
    unit: "pages",
  },
  {
    name: "Follow a diet",
    description: "Stick to your chosen healthy eating plan",
    reward: "Favorite restaurant dinner",
    type: "diet",
  },
  {
    name: "No alcohol",
    description: "Avoid alcoholic beverages (1 day off per week allowed)",
    reward: "Weekend getaway",
    type: "alcohol",
  },
];
