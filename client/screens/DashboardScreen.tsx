import React, { useContext } from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { ProgressRing } from "@/components/ProgressRing";
import { QuoteCard } from "@/components/QuoteCard";
import { ChallengeCard } from "@/components/ChallengeCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { getCompletedDaysCount, getDaysRemaining } from "@/lib/storage";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { data, loading } = useContext(AppDataContext);

  if (loading || !data) {
    return <LoadingScreen />;
  }

  const { challenges, dailyLogs } = data;
  const hasNoChallenges = challenges.length === 0;
  const completedDays = getCompletedDaysCount(dailyLogs, challenges);
  const progress = completedDays / 75;
  const startDate = challenges.length > 0 ? challenges[0].startDate : new Date().toISOString().split("T")[0];
  const daysRemaining = getDaysRemaining(startDate);

  const getChallengeCompletedDays = (challengeId: string): number => {
    return dailyLogs.filter((log) => log.completedChallenges.includes(challengeId)).length;
  };

  if (hasNoChallenges) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.backgroundRoot }]}>
        <EmptyState
          image={require("../../assets/images/empty-dashboard.png")}
          title="Start Your Journey"
          description="Add your first challenge to begin your 75-day transformation"
          actionLabel="Add Challenge"
          onAction={() => navigation.navigate("ChallengeEditor", {})}
        />
      </View>
    );
  }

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
              Days Remaining
            </ThemedText>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.daysItem}>
            <ThemedText type="h2" style={{ color: theme.success }}>
              {completedDays}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Days Complete
            </ThemedText>
          </View>
        </View>
      </View>

      <QuoteCard />

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Your Challenges
        </ThemedText>
        <View style={styles.challengesList}>
          {challenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              completedDays={getChallengeCompletedDays(challenge.id)}
              onPress={() =>
                navigation.navigate("ChallengeEditor", { challengeId: challenge.id })
              }
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  challengesList: {
    gap: Spacing.md,
  },
});
