import React, { useContext, useState, useMemo } from "react";
import { ScrollView, View, StyleSheet, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { CheckboxItem } from "@/components/CheckboxItem";
import { EmptyState } from "@/components/EmptyState";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { LanguageContext } from "@/context/LanguageContext";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function TodayScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { data, loading, toggleChallengeCompletion } = useContext(AppDataContext);
  const { t, language } = useContext(LanguageContext);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const buttonScale = useSharedValue(1);

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const localeMap: Record<string, string> = {
      en: "en-US", tr: "tr-TR", es: "es-ES", fr: "fr-FR", de: "de-DE",
      it: "it-IT", pt: "pt-BR", ru: "ru-RU", zh: "zh-CN", ja: "ja-JP",
      ko: "ko-KR", ar: "ar-SA", hi: "hi-IN", bn: "bn-BD", id: "id-ID",
      nl: "nl-NL", pl: "pl-PL", uk: "uk-UA", th: "th-TH", vi: "vi-VN",
    };
    const locale = localeMap[language] || "en-US";
    return date.toLocaleDateString(locale, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  const navigateDate = (direction: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + direction);
    setSelectedDate(date.toISOString().split("T")[0]);
  };

  const dailyLog = useMemo(() => {
    if (!data) return undefined;
    return data.dailyLogs.find((l) => l.date === selectedDate);
  }, [data, selectedDate]);

  const completedChallenges = dailyLog?.completedChallenges || [];

  const allCompleted = useMemo(() => {
    if (!data || data.challenges.length === 0) return false;
    return completedChallenges.length === data.challenges.length;
  }, [data, completedChallenges]);

  const handleToggle = async (challengeId: string) => {
    await toggleChallengeCompletion(selectedDate, challengeId);
  };

  const handleCompleteAll = async () => {
    if (!data || allCompleted) return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    buttonScale.value = withSequence(
      withSpring(0.95, { damping: 10 }),
      withSpring(1, { damping: 15 })
    );

    for (const challenge of data.challenges) {
      if (!completedChallenges.includes(challenge.id)) {
        await toggleChallengeCompletion(selectedDate, challenge.id);
      }
    }
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  if (loading || !data) {
    return <LoadingScreen />;
  }

  const { challenges } = data;
  const isToday = selectedDate === new Date().toISOString().split("T")[0];

  if (challenges.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.backgroundRoot }]}>
        <EmptyState
          image={require("../../assets/images/empty-today.png")}
          title={t.dashboard.startYourJourney}
          description={t.dashboard.addFirstChallenge}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["5xl"] + 80,
          paddingHorizontal: Spacing.lg,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dateNav}>
          <Pressable
            onPress={() => navigateDate(-1)}
            style={[styles.dateButton, { backgroundColor: theme.backgroundDefault }]}
          >
            <Feather name="chevron-left" size={24} color={theme.text} />
          </Pressable>

          <View style={styles.dateInfo}>
            <ThemedText type="h4">{formatDate(selectedDate)}</ThemedText>
            {isToday ? (
              <View style={[styles.todayBadge, { backgroundColor: theme.primary }]}>
                <ThemedText type="small" style={{ color: "#FFFFFF" }}>
                  {t.tabs.today}
                </ThemedText>
              </View>
            ) : null}
          </View>

          <Pressable
            onPress={() => navigateDate(1)}
            style={[styles.dateButton, { backgroundColor: theme.backgroundDefault }]}
          >
            <Feather name="chevron-right" size={24} color={theme.text} />
          </Pressable>
        </View>

        <View style={styles.progressInfo}>
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            {completedChallenges.length} {t.common.of} {challenges.length} {t.today.completed}
          </ThemedText>
        </View>

        <View style={styles.checkboxList}>
          {challenges.map((challenge) => (
            <CheckboxItem
              key={challenge.id}
              challenge={challenge}
              isCompleted={completedChallenges.includes(challenge.id)}
              onToggle={() => handleToggle(challenge.id)}
            />
          ))}
        </View>
      </ScrollView>

      {!allCompleted && challenges.length > 0 ? (
        <AnimatedPressable
          onPress={handleCompleteAll}
          style={[
            styles.floatingButton,
            {
              backgroundColor: theme.primary,
              bottom: tabBarHeight + Spacing.xl,
            },
            buttonAnimatedStyle,
            Shadows.floatingButton,
          ]}
        >
          <Feather name="check-circle" size={20} color="#FFFFFF" />
          <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
            {t.today.completeAll}
          </ThemedText>
        </AnimatedPressable>
      ) : null}

      {allCompleted ? (
        <View
          style={[
            styles.successBanner,
            {
              backgroundColor: theme.success,
              bottom: tabBarHeight + Spacing.xl,
            },
          ]}
        >
          <Feather name="award" size={20} color="#FFFFFF" />
          <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
            {t.today.greatJob}
          </ThemedText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
  },
  dateNav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  dateButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  dateInfo: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  todayBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  progressInfo: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  checkboxList: {
    gap: Spacing.md,
  },
  floatingButton: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    height: 56,
    borderRadius: BorderRadius.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  successBanner: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    height: 56,
    borderRadius: BorderRadius.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
});
