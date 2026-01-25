import React, { createContext, ReactNode } from "react";
import { useAppData } from "@/hooks/useAppData";
import { AppData, Challenge, UserProfile } from "@/types/challenge";

interface AppDataContextType {
  data: AppData | null;
  loading: boolean;
  error: Error | null;
  reload: () => Promise<void>;
  addChallenge: (challenge: Omit<Challenge, "id" | "createdAt">) => Promise<Challenge>;
  updateChallenge: (id: string, updates: Partial<Challenge>) => Promise<void>;
  deleteChallenge: (id: string) => Promise<void>;
  toggleChallengeCompletion: (date: string, challengeId: string) => Promise<void>;
  updateChallengeProgress: (date: string, challengeId: string, value: number, targetValue: number) => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
  resetAllData: () => Promise<void>;
}

export const AppDataContext = createContext<AppDataContextType>({
  data: null,
  loading: true,
  error: null,
  reload: async () => {},
  addChallenge: async () => ({ id: "", name: "", description: "", reward: "", startDate: "", createdAt: "", type: "checkbox" }),
  updateChallenge: async () => {},
  deleteChallenge: async () => {},
  toggleChallengeCompletion: async () => {},
  updateChallengeProgress: async () => {},
  updateProfile: async () => {},
  resetAllData: async () => {},
});

interface AppDataProviderProps {
  children: ReactNode;
}

export function AppDataProvider({ children }: AppDataProviderProps) {
  const appData = useAppData();

  return (
    <AppDataContext.Provider value={appData}>{children}</AppDataContext.Provider>
  );
}
