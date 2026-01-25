import React, { useContext, useLayoutEffect } from "react";
import { ScrollView, View, StyleSheet, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { HeaderButton } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ProgressRing } from "@/components/ProgressRing";
import { QuoteCard } from "@/components/QuoteCard";
import { ChallengeCard } from "@/components/ChallengeCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { LanguageContext } from "@/context/LanguageContext";
import { getCompletedDaysCount, getDaysRemaining, getChallengeCompletedDays as getChallengeDaysCount } from "@/lib/storage";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { data, loading } = useContext(AppDataContext);
  const { t } = useContext(LanguageContext);

  const handleAddChallenge = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate("ChallengeEditor", {});
  };

  useLayoutEffect(() => {
    navigation.getParent()?.setOptions({
      headerRight: () => (
        <HeaderButton onPress={handleAddChallenge}>
          <Feather name="plus" size={24} color={theme.primary} />
        </HeaderButton>
      ),
    });
  }, [navigation, theme]);

  if (loading || !data) {
    return <LoadingScreen />;
  }

  const { challenges, dailyLogs } = data;
  const hasNoChallenges = challenges.length === 0;
  const completedDays = getCompletedDaysCount(dailyLogs, challenges);
  const progress = completedDays / 75;
  const startDate = challenges.length > 0 ? challenges[0].startDate : new Date().toISOString().split("T")[0];
  const daysRemaining = getDaysRemaining(startDate);

  const getChallengeCompletedDays = (challengeId: string, startDate: string): number => {
    return getChallengeDaysCount(dailyLogs, challengeId, startDate);
  };

  if (hasNoChallenges) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.backgroundRoot }]}>
        <EmptyState
          image={require("../../assets/images/empty-dashboard.png")}
          title={t.dashboard.startYourJourney}
          description={t.dashboard.addFirstChallenge}
          actionLabel={t.dashboard.addChallenge}
          onAction={() => navigation.navigate("ChallengeEditor", {})}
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
          paddingBottom: tabBarHeight + Spacing.xl + 80,
          paddingHorizontal: Spacing.lg,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
        <ProgressRing progress={progress} daysCompleted={completedDays} />
      </View>

      <View
        style={[
          styles.daysCard,
          {
            backgroundColor: theme.backgroundDefault,
            borderColor: theme.cardBorder,
          },
        ]}
      >
        <View style={styles.daysRow}>
          <View style={styles.daysItem}>
            <ThemedText type="h2" style={{ color: theme.primary }}>
              {daysRemaining}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {t.dashboard.daysRemaining}
            </ThemedText>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.daysItem}>
            <ThemedText type="h2" style={{ color: theme.success }}>
              {completedDays}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {t.dashboard.daysComplete}
            </ThemedText>
          </View>
        </View>
      </View>

      <QuoteCard />

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="h4">{t.dashboard.yourChallenges}</ThemedText>
          <Pressable
            onPress={handleAddChallenge}
            style={[styles.addButton, { backgroundColor: theme.primary + "15" }]}
          >
            <Feather name="plus" size={18} color={theme.primary} />
            <ThemedText type="small" style={{ color: theme.primary, fontWeight: "600" }}>
              {t.dashboard.add}
            </ThemedText>
          </Pressable>
        </View>
        <View style={styles.challengesList}>
          {challenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              completedDays={getChallengeCompletedDays(challenge.id, challenge.startDate)}
              onPress={() =>
                navigation.navigate("ChallengeEditor", { challengeId: challenge.id })
              }
            />
          ))}
        </View>
      </View>
      </ScrollView>

      <Pressable
        onPress={handleAddChallenge}
        style={[
          styles.fab,
          {
            backgroundColor: theme.primary,
            bottom: tabBarHeight + Spacing.xl,
          },
          Shadows.floatingButton,
        ]}
      >
        <Feather name="plus" size={24} color="#FFFFFF" />
      </Pressable>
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
  heroCard: {
    alignItems: "center",
    paddingVertical: Spacing["2xl"],
    marginBottom: Spacing.lg,
  },
  daysCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  daysRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  daysItem: {
    flex: 1,
    alignItems: "center",
    gap: Spacing.xs,
  },
  divider: {
    width: 1,
    height: 50,
    marginHorizontal: Spacing.lg,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  challengesList: {
    gap: Spacing.md,
  },
  fab: {
    position: "absolute",
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
});
