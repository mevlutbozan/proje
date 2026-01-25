import React, { useContext, useState, useMemo } from "react";
import { ScrollView, View, StyleSheet, Pressable, Modal } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { StatCard } from "@/components/StatCard";
import { CalendarGrid } from "@/components/CalendarGrid";
import { EmptyState } from "@/components/EmptyState";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { LanguageContext } from "@/context/LanguageContext";
import {
  getCompletedDaysCount,
  getCurrentStreak,
  getLongestStreak,
  getWeakestChallenge,
  getWeeklyStats,
} from "@/lib/storage";
import { Challenge, DailyLog } from "@/types/challenge";

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { data, loading } = useContext(AppDataContext);
  const { t, language } = useContext(LanguageContext);
  const [selectedDay, setSelectedDay] = useState<{ date: string; log: DailyLog | null } | null>(null);

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const localeMap: Record<string, string> = {
      en: "en-US", tr: "tr-TR", es: "es-ES", fr: "fr-FR", de: "de-DE",
      it: "it-IT", pt: "pt-BR", ru: "ru-RU", zh: "zh-CN", ja: "ja-JP",
      ko: "ko-KR", ar: "ar-SA", hi: "hi-IN", bn: "bn-BD", id: "id-ID",
    };
    const locale = localeMap[language] || "en-US";
    return date.toLocaleDateString(locale, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  const handleDayPress = (date: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const log = data?.dailyLogs.find((l) => l.date === date) || null;
    setSelectedDay({ date, log });
  };

  const weeklyStats = useMemo(() => {
    if (!data) return null;
    return getWeeklyStats(data.dailyLogs, data.challenges);
  }, [data]);

  const weakestChallenge = useMemo(() => {
    if (!data) return null;
    return getWeakestChallenge(data.dailyLogs, data.challenges);
  }, [data]);

  const getTranslatedName = (challenge: Challenge): string => {
    const typeMap: Record<string, keyof typeof t.defaultChallenges> = {
      workout: "workout",
      water: "water",
      reading: "reading",
      diet: "diet",
      alcohol: "alcohol",
    };

    if (typeMap[challenge.type]) {
      return t.defaultChallenges[typeMap[challenge.type]].name;
    }

    if (challenge.type === "checkbox") {
      const dietKeywords = ["diet", "diyet", "eating", "food", "yemek", "follow", "healthy"];
      const alcoholKeywords = ["alcohol", "alkol", "no alcohol", "drink"];
      const nameLower = challenge.name.toLowerCase();
      if (dietKeywords.some((kw) => nameLower.includes(kw))) return t.defaultChallenges.diet.name;
      if (alcoholKeywords.some((kw) => nameLower.includes(kw))) return t.defaultChallenges.alcohol.name;
    }
    return challenge.name;
  };

  if (loading || !data) {
    return <LoadingScreen />;
  }

  const { challenges, dailyLogs } = data;

  if (challenges.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.backgroundRoot }]}>
        <EmptyState
          image={require("../../assets/images/empty-progress.png")}
          title={t.progress.yourProgress}
          description={t.dashboard.addFirstChallenge}
        />
      </View>
    );
  }

  const completedDays = getCompletedDaysCount(dailyLogs, challenges);
  const currentStreak = getCurrentStreak(dailyLogs, challenges);
  const longestStreak = getLongestStreak(dailyLogs, challenges);
  
  const startDate = challenges[0].startDate;
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysSinceStart = Math.max(1, Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  const totalDays = Math.min(daysSinceStart, 75);
  
  const completionRate = totalDays > 0
    ? Math.round((completedDays / totalDays) * 100)
    : 0;

  const getTrendIcon = () => {
    if (!weeklyStats) return "minus";
    switch (weeklyStats.trend) {
      case "improvement": return "trending-up";
      case "decline": return "trending-down";
      default: return "minus";
    }
  };

  const getTrendColor = () => {
    if (!weeklyStats) return theme.textSecondary;
    switch (weeklyStats.trend) {
      case "improvement": return theme.success;
      case "decline": return "#E57373";
      default: return theme.textSecondary;
    }
  };

  const getTrendText = () => {
    if (!weeklyStats) return "";
    switch (weeklyStats.trend) {
      case "improvement": return t.progress.improvement;
      case "decline": return t.progress.decline;
      default: return t.progress.steady;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.backgroundRoot }}>
      <ScrollView
        style={{ flex: 1 }}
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
            label={t.progress.currentStreak}
            value={currentStreak}
            color={theme.primary}
          />
          <StatCard
            icon="award"
            label={t.progress.longestStreak}
            value={longestStreak}
            color={theme.accent}
          />
        </View>

        <View style={styles.statsRow}>
          <StatCard
            icon="check-circle"
            label={t.progress.daysComplete}
            value={completedDays}
            color={theme.success}
          />
          <StatCard
            icon="percent"
            label={t.progress.completionRate}
            value={`${completionRate}%`}
            color={theme.primary}
          />
        </View>

        {weeklyStats ? (
          <View style={[styles.insightCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.cardBorder }]}>
            <View style={styles.insightHeader}>
              <Feather name="bar-chart-2" size={20} color={theme.primary} />
              <ThemedText type="body" style={{ fontWeight: "600" }}>
                {t.progress.weeklyTrend}
              </ThemedText>
            </View>
            <View style={styles.insightRow}>
              <View style={styles.insightStat}>
                <ThemedText type="h3" style={{ color: theme.primary }}>
                  {weeklyStats.thisWeekCompleted}
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  {t.progress.thisWeek}
                </ThemedText>
              </View>
              <View style={[styles.trendBadge, { backgroundColor: getTrendColor() + "20" }]}>
                <Feather name={getTrendIcon() as any} size={16} color={getTrendColor()} />
                <ThemedText type="small" style={{ color: getTrendColor(), fontWeight: "600" }}>
                  {getTrendText()}
                </ThemedText>
              </View>
            </View>
          </View>
        ) : null}

        {weakestChallenge ? (
          <View style={[styles.insightCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.cardBorder }]}>
            <View style={styles.insightHeader}>
              <Feather name="alert-circle" size={20} color={theme.accent} />
              <ThemedText type="body" style={{ fontWeight: "600" }}>
                {t.progress.weakestChallenge}
              </ThemedText>
            </View>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              {getTranslatedName(weakestChallenge)}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>
              {t.progress.mostMissed}
            </ThemedText>
          </View>
        ) : null}

        <View style={styles.section}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            {t.progress.calendarView}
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
              onDayPress={handleDayPress}
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            {t.progress.challengeProgress}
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
                      {getTranslatedName(challenge)}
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

      <Modal
        visible={selectedDay !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedDay(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setSelectedDay(null)}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}>
            {selectedDay ? (
              <>
                <ThemedText type="h4" style={{ marginBottom: Spacing.md }}>
                  {formatDate(selectedDay.date)}
                </ThemedText>
                
                {selectedDay.log && selectedDay.log.completedChallenges.length > 0 ? (
                  <>
                    <ThemedText type="body" style={{ color: theme.success, marginBottom: Spacing.md }}>
                      {selectedDay.log.completedChallenges.length} {t.common.of} {challenges.length} {t.today.completed}
                    </ThemedText>
                    {challenges.map((challenge) => {
                      const isCompleted = selectedDay.log?.completedChallenges.includes(challenge.id);
                      return (
                        <View key={challenge.id} style={styles.dayDetailRow}>
                          <Feather
                            name={isCompleted ? "check-circle" : "circle"}
                            size={18}
                            color={isCompleted ? theme.success : theme.textSecondary}
                          />
                          <ThemedText
                            type="body"
                            style={{
                              flex: 1,
                              color: isCompleted ? theme.text : theme.textSecondary,
                              textDecorationLine: isCompleted ? "none" : "line-through",
                            }}
                          >
                            {getTranslatedName(challenge)}
                          </ThemedText>
                        </View>
                      );
                    })}
                  </>
                ) : (
                  <View style={styles.noDataContainer}>
                    <Feather name="calendar" size={32} color={theme.textSecondary} />
                    <ThemedText type="body" style={{ color: theme.textSecondary, textAlign: "center" }}>
                      {t.today.completed}: 0
                    </ThemedText>
                  </View>
                )}
                
                <Pressable
                  style={[styles.closeButton, { backgroundColor: theme.primary }]}
                  onPress={() => setSelectedDay(null)}
                >
                  <ThemedText type="body" style={{ color: "#FFFFFF" }}>
                    {t.profile.cancel}
                  </ThemedText>
                </Pressable>
              </>
            ) : null}
          </View>
        </Pressable>
      </Modal>
    </View>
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
  insightCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  insightHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  insightRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  insightStat: {
    alignItems: "flex-start",
  },
  trendBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContent: {
    width: "100%",
    maxWidth: 340,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
  },
  dayDetailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  noDataContainer: {
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.xl,
  },
  closeButton: {
    marginTop: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
  },
});
