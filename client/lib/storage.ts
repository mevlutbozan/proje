import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppData, Challenge, DailyLog, UserProfile, DEFAULT_CHALLENGES, ChallengeProgress } from "@/types/challenge";

const STORAGE_KEY = "@75soft_data";

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const getDefaultData = (): AppData => {
  const today = new Date().toISOString().split("T")[0];
  const challenges: Challenge[] = DEFAULT_CHALLENGES.map((c) => ({
    ...c,
    id: generateId(),
    startDate: today,
    createdAt: new Date().toISOString(),
  }));

  return {
    challenges,
    dailyLogs: [],
    profile: {
      displayName: "Challenger",
    },
  };
};

const migrateData = (data: AppData): AppData => {
  let needsSave = false;
  
  data.challenges = data.challenges.map((challenge) => {
    if (challenge.type === "checkbox") {
      const nameLower = challenge.name.toLowerCase();
      const dietKeywords = ["diet", "diyet", "eating", "food", "yemek", "follow", "healthy"];
      const alcoholKeywords = ["alcohol", "alkol", "no alcohol", "drink"];
      
      if (dietKeywords.some((kw) => nameLower.includes(kw))) {
        needsSave = true;
        return { ...challenge, type: "diet" as const };
      }
      if (alcoholKeywords.some((kw) => nameLower.includes(kw))) {
        needsSave = true;
        return { ...challenge, type: "alcohol" as const };
      }
    }
    return challenge;
  });

  return data;
};

export const loadData = async (): Promise<AppData> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (json) {
      const data = JSON.parse(json) as AppData;
      const migratedData = migrateData(data);
      await saveData(migratedData);
      return migratedData;
    }
    const defaultData = getDefaultData();
    await saveData(defaultData);
    return defaultData;
  } catch (error) {
    console.error("Error loading data:", error);
    return getDefaultData();
  }
};

export const saveData = async (data: AppData): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving data:", error);
  }
};

export const addChallenge = async (challenge: Omit<Challenge, "id" | "createdAt">): Promise<Challenge> => {
  const data = await loadData();
  const newChallenge: Challenge = {
    ...challenge,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  data.challenges.push(newChallenge);
  await saveData(data);
  return newChallenge;
};

export const updateChallenge = async (id: string, updates: Partial<Challenge>): Promise<void> => {
  const data = await loadData();
  const index = data.challenges.findIndex((c) => c.id === id);
  if (index !== -1) {
    data.challenges[index] = { ...data.challenges[index], ...updates };
    await saveData(data);
  }
};

export const deleteChallenge = async (id: string): Promise<void> => {
  const data = await loadData();
  data.challenges = data.challenges.filter((c) => c.id !== id);
  data.dailyLogs = data.dailyLogs.map((log) => ({
    ...log,
    completedChallenges: log.completedChallenges.filter((cid) => cid !== id),
    progress: log.progress?.filter((p) => p.challengeId !== id),
  }));
  await saveData(data);
};

export const toggleChallengeCompletion = async (date: string, challengeId: string): Promise<void> => {
  const data = await loadData();
  let log = data.dailyLogs.find((l) => l.date === date);

  if (!log) {
    log = { date, completedChallenges: [] };
    data.dailyLogs.push(log);
  }

  const index = log.completedChallenges.indexOf(challengeId);
  if (index === -1) {
    log.completedChallenges.push(challengeId);
  } else {
    log.completedChallenges.splice(index, 1);
  }

  await saveData(data);
};

export const getDailyLog = async (date: string): Promise<DailyLog | undefined> => {
  const data = await loadData();
  return data.dailyLogs.find((l) => l.date === date);
};

export const updateProfile = async (profile: Partial<UserProfile>): Promise<void> => {
  const data = await loadData();
  data.profile = { ...data.profile, ...profile };
  await saveData(data);
};

export const resetAllData = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};

export const resetChallenge = async (challengeId: string): Promise<void> => {
  const data = await loadData();
  const challenge = data.challenges.find((c) => c.id === challengeId);
  if (challenge) {
    challenge.startDate = new Date().toISOString().split("T")[0];
    data.dailyLogs = data.dailyLogs.map((log) => ({
      ...log,
      completedChallenges: log.completedChallenges.filter((cid) => cid !== challengeId),
      progress: log.progress?.filter((p) => p.challengeId !== challengeId),
    }));
    await saveData(data);
  }
};

export const getChallengeCompletedDays = (dailyLogs: DailyLog[], challengeId: string, startDate: string): number => {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  
  return dailyLogs.filter((log) => {
    const logDate = new Date(log.date);
    logDate.setHours(0, 0, 0, 0);
    return logDate >= start && log.completedChallenges.includes(challengeId);
  }).length;
};

export const getChallengeDaysRemaining = (startDate: string): number => {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffTime = today.getTime() - start.getTime();
  const daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, 75 - daysPassed);
};

export const getChallengeCurrentDay = (startDate: string): number => {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffTime = today.getTime() - start.getTime();
  const daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return Math.min(75, Math.max(1, daysPassed + 1));
};

export const isDateInChallengeRange = (date: string, startDate: string): boolean => {
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  const end = new Date(startDate);
  end.setDate(end.getDate() + 74);
  end.setHours(0, 0, 0, 0);
  
  return checkDate >= start && checkDate <= end;
};

export const getCompletedDaysCount = (dailyLogs: DailyLog[], challenges: Challenge[]): number => {
  return dailyLogs.filter((log) => log.completedChallenges.length === challenges.length).length;
};

export const getCurrentStreak = (dailyLogs: DailyLog[], challenges: Challenge[]): number => {
  if (challenges.length === 0) return 0;

  const sortedLogs = [...dailyLogs]
    .filter((log) => log.completedChallenges.length === challenges.length)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (sortedLogs.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split("T")[0];
  
  const todayComplete = sortedLogs.some((l) => l.date === todayStr);
  const startOffset = todayComplete ? 0 : 1;

  for (let i = startOffset; i < 75 + startOffset; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toISOString().split("T")[0];

    const log = sortedLogs.find((l) => l.date === dateStr);
    if (log) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export const getLongestStreak = (dailyLogs: DailyLog[], challenges: Challenge[]): number => {
  if (challenges.length === 0) return 0;

  const completedDates = dailyLogs
    .filter((log) => log.completedChallenges.length === challenges.length)
    .map((log) => log.date)
    .sort();

  if (completedDates.length === 0) return 0;

  let maxStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < completedDates.length; i++) {
    const prevDate = new Date(completedDates[i - 1]);
    const currDate = new Date(completedDates[i]);
    const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return maxStreak;
};

export const getDaysRemaining = (startDate: string): number => {
  const start = new Date(startDate);
  const today = new Date();
  const diffTime = today.getTime() - start.getTime();
  const daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, 75 - daysPassed);
};

export const getEndDate = (startDate: string): string => {
  const start = new Date(startDate);
  start.setDate(start.getDate() + 74);
  return start.toISOString().split("T")[0];
};

export const updateChallengeProgress = async (
  date: string, 
  challengeId: string, 
  value: number, 
  targetValue: number
): Promise<void> => {
  const data = await loadData();
  let log = data.dailyLogs.find((l) => l.date === date);

  if (!log) {
    log = { date, completedChallenges: [], progress: [] };
    data.dailyLogs.push(log);
  }

  if (!log.progress) {
    log.progress = [];
  }

  let progress = log.progress.find((p) => p.challengeId === challengeId);
  if (!progress) {
    progress = { challengeId, completed: false, currentValue: 0 };
    log.progress.push(progress);
  }

  progress.currentValue = value;
  progress.completed = value >= targetValue;

  if (progress.completed && !log.completedChallenges.includes(challengeId)) {
    log.completedChallenges.push(challengeId);
  } else if (!progress.completed) {
    log.completedChallenges = log.completedChallenges.filter((id) => id !== challengeId);
  }

  await saveData(data);
};

export const getChallengeProgressValue = (dailyLog: DailyLog | undefined, challengeId: string): number => {
  if (!dailyLog?.progress) return 0;
  const progress = dailyLog.progress.find((p) => p.challengeId === challengeId);
  return progress?.currentValue || 0;
};

export const getWeakestChallenge = (dailyLogs: DailyLog[], challenges: Challenge[]): Challenge | null => {
  if (challenges.length === 0) return null;

  const completionCounts = challenges.map((challenge) => ({
    challenge,
    count: dailyLogs.filter((log) => log.completedChallenges.includes(challenge.id)).length,
  }));

  completionCounts.sort((a, b) => a.count - b.count);
  return completionCounts[0]?.challenge || null;
};

export const getWeeklyStats = (dailyLogs: DailyLog[], challenges: Challenge[]): {
  thisWeekCompleted: number;
  lastWeekCompleted: number;
  trend: "improvement" | "decline" | "steady";
} => {
  const today = new Date();
  const thisWeekStart = new Date(today);
  thisWeekStart.setDate(today.getDate() - today.getDay());
  thisWeekStart.setHours(0, 0, 0, 0);
  
  const lastWeekStart = new Date(thisWeekStart);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);
  
  const lastWeekEnd = new Date(thisWeekStart);
  lastWeekEnd.setDate(lastWeekEnd.getDate() - 1);

  const thisWeekCompleted = dailyLogs.filter((log) => {
    const logDate = new Date(log.date);
    return logDate >= thisWeekStart && log.completedChallenges.length === challenges.length;
  }).length;

  const lastWeekCompleted = dailyLogs.filter((log) => {
    const logDate = new Date(log.date);
    return logDate >= lastWeekStart && logDate <= lastWeekEnd && log.completedChallenges.length === challenges.length;
  }).length;

  let trend: "improvement" | "decline" | "steady" = "steady";
  if (thisWeekCompleted > lastWeekCompleted) trend = "improvement";
  else if (thisWeekCompleted < lastWeekCompleted) trend = "decline";

  return { thisWeekCompleted, lastWeekCompleted, trend };
};

export const getChallengeStreak = (dailyLogs: DailyLog[], challengeId: string): number => {
  const sortedLogs = [...dailyLogs]
    .filter((log) => log.completedChallenges.includes(challengeId))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (sortedLogs.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split("T")[0];
  
  const todayComplete = sortedLogs.some((l) => l.date === todayStr);
  const startOffset = todayComplete ? 0 : 1;

  for (let i = startOffset; i < 75 + startOffset; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toISOString().split("T")[0];

    const log = sortedLogs.find((l) => l.date === dateStr);
    if (log) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export interface ChallengeBadge {
  challengeId: string;
  challengeName: string;
  streak: number;
  milestone: number;
}

export const getChallengeStreakBadges = (dailyLogs: DailyLog[], challenges: Challenge[]): ChallengeBadge[] => {
  const milestones = [7, 14, 21, 30, 45, 60, 75];
  const badges: ChallengeBadge[] = [];

  for (const challenge of challenges) {
    const streak = getChallengeStreak(dailyLogs, challenge.id);
    const milestone = milestones.filter((m) => streak >= m).pop() || 0;
    
    if (milestone > 0) {
      badges.push({
        challengeId: challenge.id,
        challengeName: challenge.name,
        streak,
        milestone,
      });
    }
  }

  return badges.sort((a, b) => b.streak - a.streak);
};
