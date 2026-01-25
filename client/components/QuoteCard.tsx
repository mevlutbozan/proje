import React, { useMemo, useContext } from "react";
import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/context/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { getCurrentStreak, getCompletedDaysCount } from "@/lib/storage";

export function QuoteCard() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { data } = useContext(AppDataContext);
  
  const quotes = t.quotes || [];

  const { quote, icon, color } = useMemo(() => {
    if (!data || !quotes || quotes.length === 0) {
      return { 
        quote: quotes[0] || "Every day is a new opportunity.", 
        icon: "heart" as const, 
        color: theme.accent 
      };
    }

    const { challenges, dailyLogs } = data;
    const today = new Date().toISOString().split("T")[0];
    const todayLog = dailyLogs.find((l) => l.date === today);
    const todayCompleted = todayLog?.completedChallenges.length || 0;
    const totalChallenges = challenges.length;
    const currentStreak = getCurrentStreak(dailyLogs, challenges);
    const completedDays = getCompletedDaysCount(dailyLogs, challenges);

    const baseIndex = new Date().getDate() % quotes.length;

    if (todayCompleted === totalChallenges && totalChallenges > 0) {
      return { 
        quote: quotes[(baseIndex + 5) % quotes.length] || quotes[0], 
        icon: "award" as const, 
        color: theme.success 
      };
    }

    if (currentStreak >= 7) {
      return { 
        quote: quotes[(baseIndex + 3) % quotes.length] || quotes[0], 
        icon: "zap" as const, 
        color: theme.primary 
      };
    }

    if (completedDays >= 30) {
      return { 
        quote: quotes[(baseIndex + 7) % quotes.length] || quotes[0], 
        icon: "star" as const, 
        color: theme.accent 
      };
    }

    if (todayCompleted > 0 && todayCompleted < totalChallenges) {
      return { 
        quote: quotes[(baseIndex + 2) % quotes.length] || quotes[0], 
        icon: "trending-up" as const, 
        color: theme.primary 
      };
    }

    return { 
      quote: quotes[baseIndex] || quotes[0], 
      icon: "heart" as const, 
      color: theme.accent 
    };
  }, [quotes, data, theme]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.cardBorder,
        },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + "20" }]}>
        <Feather name={icon} size={20} color={color} />
      </View>
      <ThemedText type="body" style={styles.quote}>
        "{quote}"
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  quote: {
    flex: 1,
    fontStyle: "italic",
    lineHeight: 22,
  },
});
