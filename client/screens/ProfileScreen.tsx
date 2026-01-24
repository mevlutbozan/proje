import React, { useContext, useState } from "react";
import { View, StyleSheet, Image, Pressable, TextInput, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { getCompletedDaysCount } from "@/lib/storage";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface MilestoneProps {
  day: number;
  title: string;
  isUnlocked: boolean;
}

function MilestoneBadge({ day, title, isUnlocked }: MilestoneProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.milestone,
        {
          backgroundColor: isUnlocked ? theme.accent + "20" : theme.backgroundSecondary,
          borderColor: isUnlocked ? theme.accent : theme.cardBorder,
        },
      ]}
    >
      <Image
        source={require("../../assets/images/milestone-badge.png")}
        style={[styles.milestoneIcon, { opacity: isUnlocked ? 1 : 0.3 }]}
      />
      <View style={styles.milestoneText}>
        <ThemedText
          type="body"
          style={{ fontWeight: "600", opacity: isUnlocked ? 1 : 0.5 }}
        >
          Day {day}
        </ThemedText>
        <ThemedText
          type="small"
          style={{ color: theme.textSecondary, opacity: isUnlocked ? 1 : 0.5 }}
        >
          {title}
        </ThemedText>
      </View>
      {isUnlocked ? (
        <Feather name="check-circle" size={20} color={theme.success} />
      ) : (
        <Feather name="lock" size={20} color={theme.textSecondary} />
      )}
    </View>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { data, loading, updateProfile, resetAllData } = useContext(AppDataContext);
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");

  React.useEffect(() => {
    if (data?.profile.displayName) {
      setDisplayName(data.profile.displayName);
    }
  }, [data?.profile.displayName]);

  if (loading || !data) {
    return <LoadingScreen />;
  }

  const completedDays = getCompletedDaysCount(data.dailyLogs, data.challenges);

  const milestones = [
    { day: 7, title: "First Week" },
    { day: 14, title: "Two Weeks Strong" },
    { day: 30, title: "One Month" },
    { day: 45, title: "Halfway There" },
    { day: 60, title: "Almost Done" },
    { day: 75, title: "Challenge Complete!" },
  ];

  const handleSaveName = async () => {
    if (displayName.trim()) {
      await updateProfile({ displayName: displayName.trim() });
      setIsEditing(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleResetData = () => {
    Alert.alert(
      "Reset All Data",
      "This will delete all your challenges and progress. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await resetAllData();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.profileSection}>
        <Image
          source={require("../../assets/images/avatar-default.png")}
          style={styles.avatar}
        />
        {isEditing ? (
          <View style={styles.editNameRow}>
            <TextInput
              value={displayName}
              onChangeText={setDisplayName}
              style={[
                styles.nameInput,
                {
                  color: theme.text,
                  backgroundColor: theme.backgroundDefault,
                  borderColor: theme.primary,
                },
              ]}
              placeholder="Your name"
              placeholderTextColor={theme.textSecondary}
              autoFocus
            />
            <Pressable onPress={handleSaveName} style={styles.saveButton}>
              <Feather name="check" size={24} color={theme.success} />
            </Pressable>
          </View>
        ) : (
          <Pressable onPress={() => setIsEditing(true)} style={styles.nameRow}>
            <ThemedText type="h3">{data.profile.displayName}</ThemedText>
            <Feather name="edit-2" size={18} color={theme.textSecondary} />
          </Pressable>
        )}
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {completedDays} days completed
        </ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Milestones
        </ThemedText>
        <View style={styles.milestonesList}>
          {milestones.map((milestone) => (
            <MilestoneBadge
              key={milestone.day}
              day={milestone.day}
              title={milestone.title}
              isUnlocked={completedDays >= milestone.day}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Manage Challenges
        </ThemedText>
        <Button onPress={() => navigation.navigate("ChallengeEditor", {})}>
          Add New Challenge
        </Button>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Data
        </ThemedText>
        <Pressable
          onPress={handleResetData}
          style={[
            styles.dangerButton,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: "#FF6B6B",
            },
          ]}
        >
          <Feather name="trash-2" size={20} color="#FF6B6B" />
          <ThemedText type="body" style={{ color: "#FF6B6B" }}>
            Reset All Data
          </ThemedText>
        </Pressable>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  profileSection: {
    alignItems: "center",
    paddingVertical: Spacing["2xl"],
    gap: Spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  editNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    width: "100%",
    maxWidth: 280,
  },
  nameInput: {
    flex: 1,
    height: 44,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    paddingHorizontal: Spacing.lg,
    fontSize: 18,
    textAlign: "center",
  },
  saveButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    marginTop: Spacing["2xl"],
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  milestonesList: {
    gap: Spacing.md,
  },
  milestone: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.md,
  },
  milestoneIcon: {
    width: 36,
    height: 36,
  },
  milestoneText: {
    flex: 1,
    gap: 2,
  },
  dangerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
});
