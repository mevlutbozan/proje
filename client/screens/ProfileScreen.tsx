import React, { useContext, useState } from "react";
import { View, StyleSheet, Image, Pressable, TextInput, Alert, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { LanguageContext } from "@/context/LanguageContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { getCompletedDaysCount } from "@/lib/storage";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface MilestoneProps {
  day: number;
  title: string;
  isUnlocked: boolean;
  dayLabel: string;
}

function MilestoneBadge({ day, title, isUnlocked, dayLabel }: MilestoneProps) {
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
          {dayLabel} {day}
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
  const { t } = useContext(LanguageContext);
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
    { day: 7, title: t.milestones.firstWeek },
    { day: 14, title: t.milestones.twoWeeks },
    { day: 30, title: t.milestones.oneMonth },
    { day: 45, title: t.milestones.halfway },
    { day: 60, title: t.milestones.twoMonths },
    { day: 75, title: t.milestones.complete },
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
      t.profile.resetProgress,
      t.challenge.resetConfirm,
      [
        { text: t.profile.cancel, style: "cancel" },
        {
          text: t.challenge.reset,
          style: "destructive",
          onPress: async () => {
            await resetAllData();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  const handlePickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow access to your photo library to change your profile photo."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await updateProfile({ avatarUri: result.assets[0].uri });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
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
        <Pressable onPress={handlePickImage} style={styles.avatarContainer}>
          <Image
            source={
              data.profile.avatarUri 
                ? { uri: data.profile.avatarUri } 
                : require("../../assets/images/avatar-default.png")
            }
            style={styles.avatar}
          />
          <View style={[styles.avatarEditBadge, { backgroundColor: theme.primary }]}>
            <Feather name="camera" size={14} color="#FFFFFF" />
          </View>
        </Pressable>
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
              placeholder={t.profile.yourName}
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
          {completedDays} {t.common.days} {t.common.completed.toLowerCase()}
        </ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          {t.profile.milestones}
        </ThemedText>
        <View style={styles.milestonesList}>
          {milestones.map((milestone) => (
            <MilestoneBadge
              key={milestone.day}
              day={milestone.day}
              title={milestone.title}
              isUnlocked={completedDays >= milestone.day}
              dayLabel={t.common.day}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          {t.profile.settings}
        </ThemedText>
        <Button onPress={() => navigation.navigate("ChallengeEditor", {})}>
          {t.profile.addNewChallenge}
        </Button>
      </View>

      <View style={styles.section}>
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
            {t.profile.resetProgress}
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
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarEditBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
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
