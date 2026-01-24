import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  interpolateColor,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Challenge } from "@/types/challenge";

interface CheckboxItemProps {
  challenge: Challenge;
  isCompleted: boolean;
  onToggle: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CheckboxItem({ challenge, isCompleted, onToggle }: CheckboxItemProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);
  const checkboxScale = useSharedValue(isCompleted ? 1 : 0);

  React.useEffect(() => {
    checkboxScale.value = withSpring(isCompleted ? 1 : 0, {
      damping: 12,
      stiffness: 180,
    });
  }, [isCompleted]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const checkboxStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      checkboxScale.value,
      [0, 1],
      ["transparent", theme.success]
    );
    return {
      backgroundColor,
      borderColor: isCompleted ? theme.success : theme.checkboxBorder,
    };
  });

  const checkmarkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkboxScale.value }],
    opacity: checkboxScale.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 200 });
  };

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
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.cardBorder,
        },
        containerStyle,
      ]}
    >
      <Animated.View style={[styles.checkbox, checkboxStyle]}>
        <Animated.View style={checkmarkStyle}>
          <Feather name="check" size={18} color="#FFFFFF" />
        </Animated.View>
      </Animated.View>

      <View style={styles.content}>
        <ThemedText
          type="body"
          style={[
            styles.title,
            isCompleted && { textDecorationLine: "line-through", opacity: 0.6 },
          ]}
        >
          {challenge.name}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {challenge.description}
        </ThemedText>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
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
  content: {
    flex: 1,
    gap: Spacing.xs,
  },
  title: {
    fontWeight: "500",
  },
});
