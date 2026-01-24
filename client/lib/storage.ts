import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppData, Challenge, DailyLog, UserProfile, DEFAULT_CHALLENGES } from "@/types/challenge";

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

export const loadData = async (): Promise<AppData> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (json) {
      return JSON.parse(json);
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

  for (let i = 0; i < 75; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toISOString().split("T")[0];

    const log = sortedLogs.find((l) => l.date === dateStr);
    if (log) {
      streak++;
    } else if (i > 0) {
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
