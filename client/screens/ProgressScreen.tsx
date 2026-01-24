import React, { useContext } from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import { ThemedText } from "@/components/ThemedText";
import { StatCard } from "@/components/StatCard";
import { CalendarGrid } from "@/components/CalendarGrid";
import { EmptyState } from "@/components/EmptyState";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import {
  getCompletedDaysCount,
  getCurrentStreak,
  getLongestStreak,
} from "@/lib/storage";

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { data, loading } = useContext(AppDataContext);

  if (loading || !data) {
    return <LoadingScreen />;
  }

  const { challenges, dailyLogs } = data;

  if (challenges.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.backgroundRoot }]}>
        <EmptyState
          image={require("../../assets/images/empty-progress.png")}
          title="Track Your Progress"
          description="Start adding challenges to see your 75-day journey unfold"
        />
      </View>
    );
  }

  const completedDays = getCompletedDaysCount(dailyLogs, challenges);
  const currentStreak = getCurrentStreak(dailyLogs, challenges);
  const longestStreak = getLongestStreak(dailyLogs, challenges);
  const completionRate =
    dailyLogs.length > 0
      ? Math.round((completedDays / dailyLogs.length) * 100)
      : 0;
  const startDate = challenges[0].startDate;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.statsRow}>
        <StatCard
          icon="zap"
          label="Current Streak"
          value={currentStreak}
          color={theme.primary}
        />
        <StatCard
          icon="award"
          label="Longest Streak"
          value={longestStreak}
          color={theme.accent}
        />
      </View>

      <View style={styles.statsRow}>
        <StatCard
          icon="check-circle"
          label="Days Complete"
          value={completedDays}
          color={theme.success}
        />
        <StatCard
          icon="percent"
          label="Completion Rate"
          value={`${completionRate}%`}
          color={theme.primary}
        />
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          75-Day Calendar
        </ThemedText>
        <View
          style={[
            styles.calendarCard,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.cardBorder,
            },
          ]}
        >
          <CalendarGrid
            startDate={startDate}
            dailyLogs={dailyLogs}
            challenges={challenges}
          />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Per-Challenge Progress
        </ThemedText>
        <View style={styles.challengeBreakdown}>
          {challenges.map((challenge) => {
            const completedCount = dailyLogs.filter((log) =>
              log.completedChallenges.includes(challenge.id)
            ).length;
            const progress = completedCount / 75;

            return (
              <View
                key={challenge.id}
                style={[
                  styles.challengeProgress,
                  {
                    backgroundColor: theme.backgroundDefault,
                    borderColor: theme.cardBorder,
                  },
                ]}
              >
                <View style={styles.challengeHeader}>
                  <ThemedText type="body" numberOfLines={1} style={styles.challengeName}>
                    {challenge.name}
                  </ThemedText>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    {completedCount}/75
                  </ThemedText>
                </View>
                <View
                  style={[styles.progressTrack, { backgroundColor: theme.progressTrack }]}
                >
                  <View
                    style={[
                      styles.progressBar,
                      {
                        width: `${progress * 100}%`,
                        backgroundColor: theme.primary,
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  calendarCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  challengeBreakdown: {
    gap: Spacing.md,
  },
  challengeProgress: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  challengeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  challengeName: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 4,
  },
});
