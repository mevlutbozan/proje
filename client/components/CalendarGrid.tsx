import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { DailyLog, Challenge } from "@/types/challenge";

interface CalendarGridProps {
  startDate: string;
  dailyLogs: DailyLog[];
  challenges: Challenge[];
  onDayPress?: (date: string) => void;
}

type DayStatus = "completed" | "partial" | "missed" | "upcoming" | "today";

export function CalendarGrid({
  startDate,
  dailyLogs,
  challenges,
  onDayPress,
}: CalendarGridProps) {
  const { theme } = useTheme();

  const getDayStatus = (date: Date, dayIndex: number): DayStatus => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);

    const dateStr = checkDate.toISOString().split("T")[0];
    const log = dailyLogs.find((l) => l.date === dateStr);

    if (checkDate.getTime() === today.getTime()) {
      if (log && log.completedChallenges.length === challenges.length) {
        return "completed";
      }
      return "today";
    }

    if (checkDate > today) {
      return "upcoming";
    }

    if (!log || log.completedChallenges.length === 0) {
      return "missed";
    }

    if (log.completedChallenges.length === challenges.length) {
      return "completed";
    }

    return "partial";
  };

  const getStatusColor = (status: DayStatus): string => {
    switch (status) {
      case "completed":
        return theme.success;
      case "partial":
        return theme.accent;
      case "missed":
        return theme.textSecondary + "40";
      case "today":
        return theme.primary;
      case "upcoming":
        return theme.progressTrack;
    }
  };

  const days = Array.from({ length: 75 }, (_, i) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    return {
      dayNumber: i + 1,
      date,
      dateStr: date.toISOString().split("T")[0],
    };
  });

  const handleDayPress = (dateStr: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onDayPress?.(dateStr);
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {days.map((day) => {
          const status = getDayStatus(day.date, day.dayNumber - 1);
          const color = getStatusColor(status);
          const isToday = status === "today";

          return (
            <Pressable
              key={day.dayNumber}
              onPress={() => handleDayPress(day.dateStr)}
              style={[
                styles.day,
                {
                  backgroundColor: color,
                  borderWidth: isToday ? 2 : 0,
                  borderColor: isToday ? theme.primary : "transparent",
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.dayText,
                  {
                    color:
                      status === "completed" || status === "partial"
                        ? "#FFFFFF"
                        : theme.textSecondary,
                  },
                ]}
              >
                {day.dayNumber}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: theme.success }]} />
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Completed
          </ThemedText>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: theme.accent }]} />
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Partial
          </ThemedText>
        </View>
        <View style={styles.legendItem}>
          <View
            style={[styles.legendDot, { backgroundColor: theme.textSecondary + "40" }]}
          />
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Missed
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.lg,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    justifyContent: "center",
  },
  day: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  dayText: {
    fontSize: 11,
    fontWeight: "600",
  },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.xl,
    paddingTop: Spacing.sm,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 4,
  },
});
