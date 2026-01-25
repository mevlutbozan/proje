import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";

export function ThemeToggle() {
  const { theme, isDark, toggleTheme } = useTheme();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleTheme();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={styles.button}
      hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
      testID="button-theme-toggle"
    >
      <Feather
        name={isDark ? "sun" : "moon"}
        size={24}
        color={theme.primary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: Spacing.sm,
    marginLeft: Spacing.sm,
    marginTop: Spacing.lg,
  },
});
