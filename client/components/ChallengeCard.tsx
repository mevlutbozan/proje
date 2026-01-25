import React, { useContext, useMemo } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { Challenge } from "@/types/challenge";
import { LanguageContext } from "@/context/LanguageContext";

interface ChallengeCardProps {
  challenge: Challenge;
  completedDays: number;
  totalDays?: number;
  onPress?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ChallengeCard({
  challenge,
  completedDays,
  totalDays = 75,
  onPress,
}: ChallengeCardProps) {
  const { theme } = useTheme();
  const { t } = useContext(LanguageContext);
  const scale = useSharedValue(1);
  const progress = completedDays / totalDays;

  const translatedChallenge = useMemo(() => {
    if (challenge.type === "workout") {
      return {
        name: t.defaultChallenges.workout.name,
        description: t.defaultChallenges.workout.description,
        reward: t.defaultChallenges.workout.reward,
      };
    }
    
    if (challenge.type === "water") {
      return {
        name: t.defaultChallenges.water.name,
        description: t.defaultChallenges.water.description,
        reward: t.defaultChallenges.water.reward,
      };
    }
    
    if (challenge.type === "reading") {
      return {
        name: t.defaultChallenges.reading.name,
        description: t.defaultChallenges.reading.description,
        reward: t.defaultChallenges.reading.reward,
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
          reward: t.defaultChallenges.diet.reward,
        };
      }
      
      if (alcoholKeywords.some((kw) => nameLower.includes(kw))) {
        return {
          name: t.defaultChallenges.alcohol.name,
          description: t.defaultChallenges.alcohol.description,
          reward: t.defaultChallenges.alcohol.reward,
        };
      }
    }

    return {
      name: challenge.name,
      description: challenge.description,
      reward: challenge.reward,
    };
  }, [challenge, t]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.cardBorder,
        },
        animatedStyle,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <ThemedText type="h4" numberOfLines={1} style={styles.title}>
            {translatedChallenge.name}
          </ThemedText>
          <Feather name="chevron-right" size={20} color={theme.textSecondary} />
        </View>
        <ThemedText
          type="small"
          numberOfLines={2}
          style={{ color: theme.textSecondary }}
        >
          {translatedChallenge.description}
        </ThemedText>
      </View>

      <View style={styles.progressSection}>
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
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {completedDays} / {totalDays} {t.common.days.toLowerCase()}
        </ThemedText>
      </View>

      {translatedChallenge.reward ? (
        <View style={[styles.rewardTag, { backgroundColor: theme.accent + "20" }]}>
          <Feather name="gift" size={14} color={theme.accent} />
          <ThemedText type="small" style={{ color: theme.accent }}>
            {translatedChallenge.reward}
          </ThemedText>
        </View>
      ) : null}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.md,
    ...Shadows.card,
  },
  header: {
    gap: Spacing.xs,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  progressSection: {
    gap: Spacing.sm,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 3,
  },
  rewardTag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
});
