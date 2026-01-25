import React, { useContext, useState, useMemo } from "react";
import { ScrollView, View, StyleSheet, Pressable, Modal } from "react-native";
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
import { EmptyState } from "@/components/EmptyState";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { LanguageContext } from "@/context/LanguageContext";
import { Challenge } from "@/types/challenge";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ChallengeItemProps {
  challenge: Challenge;
  isCompleted: boolean;
  onToggle: () => void;
  theme: any;
  translatedName: string;
  translatedDescription: string;
}

function ChallengeItem({ challenge, isCompleted, onToggle, theme, translatedName, translatedDescription }: ChallengeItemProps) {
  const scale = useSharedValue(1);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (!isCompleted) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      scale.value = withSequence(
        withSpring(1.02, { damping: 10, stiffness: 200 }),
        withSpring(1, { damping: 15, stiffness: 200 })
      );
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onToggle();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        styles.challengeCard,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: isCompleted ? theme.success : theme.cardBorder,
          borderWidth: isCompleted ? 2 : 1,
        },
        containerStyle,
      ]}
    >
      <View style={styles.challengeHeader}>
        <View style={[
          styles.checkbox, 
          { 
            backgroundColor: isCompleted ? theme.success : "transparent",
            borderColor: isCompleted ? theme.success : theme.checkboxBorder 
          }
        ]}>
          {isCompleted ? (
            <Feather name="check" size={18} color="#FFFFFF" />
          ) : null}
        </View>
        <View style={styles.challengeContent}>
          <ThemedText
            type="body"
            style={[
              styles.challengeTitle,
              isCompleted && { textDecorationLine: "line-through", opacity: 0.6 },
            ]}
          >
            {translatedName}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {translatedDescription}
          </ThemedText>
        </View>
      </View>
    </AnimatedPressable>
  );
}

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
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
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

  const getTranslatedChallenge = (challenge: Challenge) => {
    if (challenge.type === "workout") {
      return {
        name: t.defaultChallenges.workout.name,
        description: t.defaultChallenges.workout.description,
      };
    }
    if (challenge.type === "water") {
      return {
        name: t.defaultChallenges.water.name,
        description: t.defaultChallenges.water.description,
      };
    }
    if (challenge.type === "reading") {
      return {
        name: t.defaultChallenges.reading.name,
        description: t.defaultChallenges.reading.description,
      };
    }
    if (challenge.type === "checkbox") {
      const dietKeywords = ["diet", "diyet", "eating", "food", "yemek", "follow"];
      const alcoholKeywords = ["alcohol", "alkol", "no alcohol"];
      const nameLower = challenge.name.toLowerCase();
      
      if (dietKeywords.some((kw) => nameLower.includes(kw))) {
        return {
          name: t.defaultChallenges.diet.name,
          description: t.defaultChallenges.diet.description,
        };
      }
      if (alcoholKeywords.some((kw) => nameLower.includes(kw))) {
        return {
          name: t.defaultChallenges.alcohol.name,
          description: t.defaultChallenges.alcohol.description,
        };
      }
    }
    return {
      name: challenge.name,
      description: challenge.description,
    };
  };

  const handleToggle = async (challengeId: string) => {
    await toggleChallengeCompletion(selectedDate, challengeId);
  };

  const handleFinishDay = async () => {
    if (!data) return;
    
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
    setShowFinishConfirm(false);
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

        <View style={styles.challengeList}>
          {challenges.map((challenge) => {
            const translated = getTranslatedChallenge(challenge);
            return (
              <ChallengeItem
                key={challenge.id}
                challenge={challenge}
                isCompleted={completedChallenges.includes(challenge.id)}
                onToggle={() => handleToggle(challenge.id)}
                theme={theme}
                translatedName={translated.name}
                translatedDescription={translated.description}
              />
            );
          })}
        </View>
      </ScrollView>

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

      <Modal
        visible={showFinishConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFinishConfirm(false)}
      >
        <Pressable 
          style={styles.modalOverlay} 
          onPress={() => setShowFinishConfirm(false)}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]}>
            <ThemedText type="h4" style={{ textAlign: "center", marginBottom: Spacing.md }}>
              {t.today.finishDay}
            </ThemedText>
            <ThemedText type="body" style={{ textAlign: "center", color: theme.textSecondary, marginBottom: Spacing.xl }}>
              {t.today.allTasksComplete}
            </ThemedText>
            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, { backgroundColor: theme.cardBorder }]}
                onPress={() => setShowFinishConfirm(false)}
              >
                <ThemedText type="body">{t.challenge.cancel}</ThemedText>
              </Pressable>
              <Pressable
                style={[styles.modalButton, { backgroundColor: theme.primary }]}
                onPress={handleFinishDay}
              >
                <ThemedText type="body" style={{ color: "#FFFFFF" }}>{t.today.finishDay}</ThemedText>
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Modal>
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
  challengeList: {
    gap: Spacing.md,
  },
  challengeCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  challengeHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.lg,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  challengeContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  challengeTitle: {
    fontWeight: "500",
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContent: {
    width: "100%",
    maxWidth: 320,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
  },
});
