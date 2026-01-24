export interface Challenge {
  id: string;
  name: string;
  description: string;
  reward: string;
  startDate: string;
  createdAt: string;
}

export interface DailyLog {
  date: string;
  completedChallenges: string[];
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
  },
  {
    name: "Drink 3L of water",
    description: "Stay hydrated with at least 3 liters of water",
    reward: "Spa day",
  },
  {
    name: "Read 10 pages",
    description: "Read at least 10 pages of a non-fiction book",
    reward: "New book",
  },
  {
    name: "Follow a diet",
    description: "Stick to your chosen healthy eating plan",
    reward: "Favorite restaurant dinner",
  },
  {
    name: "No alcohol",
    description: "Avoid alcoholic beverages (1 day off per week allowed)",
    reward: "Weekend getaway",
  },
];
