import { useState, useEffect, useCallback } from "react";
import { AppData, Challenge, DailyLog, UserProfile } from "@/types/challenge";
import * as Storage from "@/lib/storage";

export function useAppData() {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const reload = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const loadedData = await Storage.loadData();
      setData(loadedData);
    } catch (e) {
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const addChallenge = useCallback(
    async (challenge: Omit<Challenge, "id" | "createdAt">) => {
      const newChallenge = await Storage.addChallenge(challenge);
      setData((prev) =>
        prev ? { ...prev, challenges: [...prev.challenges, newChallenge] } : prev
      );
      return newChallenge;
    },
    []
  );

  const updateChallenge = useCallback(
    async (id: string, updates: Partial<Challenge>) => {
      await Storage.updateChallenge(id, updates);
      setData((prev) =>
        prev
          ? {
              ...prev,
              challenges: prev.challenges.map((c) =>
                c.id === id ? { ...c, ...updates } : c
              ),
            }
          : prev
      );
    },
    []
  );

  const deleteChallenge = useCallback(async (id: string) => {
    await Storage.deleteChallenge(id);
    setData((prev) =>
      prev
        ? {
            ...prev,
            challenges: prev.challenges.filter((c) => c.id !== id),
            dailyLogs: prev.dailyLogs.map((log) => ({
              ...log,
              completedChallenges: log.completedChallenges.filter((cid) => cid !== id),
            })),
          }
        : prev
    );
  }, []);

  const toggleChallengeCompletion = useCallback(
    async (date: string, challengeId: string) => {
      await Storage.toggleChallengeCompletion(date, challengeId);
      setData((prev) => {
        if (!prev) return prev;

        const existingLogIndex = prev.dailyLogs.findIndex((l) => l.date === date);
        let newLogs: DailyLog[];

        if (existingLogIndex === -1) {
          newLogs = [...prev.dailyLogs, { date, completedChallenges: [challengeId] }];
        } else {
          newLogs = prev.dailyLogs.map((log, i) => {
            if (i !== existingLogIndex) return log;
            const isCompleted = log.completedChallenges.includes(challengeId);
            return {
              ...log,
              completedChallenges: isCompleted
                ? log.completedChallenges.filter((id) => id !== challengeId)
                : [...log.completedChallenges, challengeId],
            };
          });
        }

        return { ...prev, dailyLogs: newLogs };
      });
    },
    []
  );

  const updateProfile = useCallback(async (profile: Partial<UserProfile>) => {
    await Storage.updateProfile(profile);
    setData((prev) =>
      prev ? { ...prev, profile: { ...prev.profile, ...profile } } : prev
    );
  }, []);

  const resetAllData = useCallback(async () => {
    await Storage.resetAllData();
    await reload();
  }, [reload]);

  return {
    data,
    loading,
    error,
    reload,
    addChallenge,
    updateChallenge,
    deleteChallenge,
    toggleChallengeCompletion,
    updateProfile,
    resetAllData,
  };
}
