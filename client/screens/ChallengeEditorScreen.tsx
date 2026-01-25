import React, { useContext, useState, useLayoutEffect } from "react";
import { View, StyleSheet, TextInput, Alert, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HeaderButton } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AppDataContext } from "@/context/AppDataContext";
import { LanguageContext } from "@/context/LanguageContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { resetChallenge } from "@/lib/storage";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ChallengeEditor">;
type RouteProps = RouteProp<RootStackParamList, "ChallengeEditor">;

export default function ChallengeEditorScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { data, addChallenge, updateChallenge, deleteChallenge, refreshData } =
    useContext(AppDataContext);
  const { t } = useContext(LanguageContext);

  const challengeId = route.params?.challengeId;
  const existingChallenge = challengeId
    ? data?.challenges.find((c) => c.id === challengeId)
    : undefined;
  const isEditing = !!existingChallenge;

  const [name, setName] = useState(existingChallenge?.name || "");
  const [description, setDescription] = useState(existingChallenge?.description || "");
  const [reward, setReward] = useState(existingChallenge?.reward || "");
  const [startDate, setStartDate] = useState(
    existingChallenge?.startDate || new Date().toISOString().split("T")[0]
  );

  const canSave = name.trim().length > 0;

  const handleSave = async () => {
    if (!canSave) return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    if (isEditing && challengeId) {
      await updateChallenge(challengeId, {
        name: name.trim(),
        description: description.trim(),
        reward: reward.trim(),
        startDate,
      });
    } else {
      await addChallenge({
        name: name.trim(),
        description: description.trim(),
        reward: reward.trim(),
        startDate,
      });
    }

    navigation.goBack();
  };

  const handleDelete = () => {
    if (!isEditing || !challengeId) return;

    Alert.alert(
      t.challenge.delete,
      t.challenge.deleteConfirm,
      [
        { text: t.challenge.cancel, style: "cancel" },
        {
          text: t.challenge.delete,
          style: "destructive",
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await deleteChallenge(challengeId);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleReset = () => {
    if (!isEditing || !challengeId) return;

    Alert.alert(
      t.challenge.reset,
      t.challenge.resetConfirm,
      [
        { text: t.challenge.cancel, style: "cancel" },
        {
          text: t.challenge.reset,
          style: "destructive",
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await resetChallenge(challengeId);
            await refreshData();
            setStartDate(new Date().toISOString().split("T")[0]);
          },
        },
      ]
    );
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: isEditing ? t.challenge.editChallenge : t.challenge.newChallenge,
      headerLeft: () => (
        <HeaderButton onPress={() => navigation.goBack()}>
          <ThemedText style={{ color: theme.primary }}>{t.challenge.cancel}</ThemedText>
        </HeaderButton>
      ),
      headerRight: () => (
        <HeaderButton onPress={handleSave} disabled={!canSave}>
          <ThemedText
            style={{
              color: canSave ? theme.primary : theme.textSecondary,
              fontWeight: "600",
            }}
          >
            {t.challenge.save}
          </ThemedText>
        </HeaderButton>
      ),
    });
  }, [navigation, isEditing, canSave, name, description, reward, startDate, t]);

  return (
    <KeyboardAwareScrollViewCompat
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: Spacing["3xl"],
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
    >
      <View style={styles.formGroup}>
        <ThemedText type="body" style={[styles.label, { color: theme.textSecondary }]}>
          {t.challenge.challengeName} *
        </ThemedText>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g., 45-minute workout"
          placeholderTextColor={theme.textSecondary}
          style={[
            styles.input,
            {
              color: theme.text,
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.cardBorder,
            },
          ]}
        />
      </View>

      <View style={styles.formGroup}>
        <ThemedText type="body" style={[styles.label, { color: theme.textSecondary }]}>
          {t.challenge.description}
        </ThemedText>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="What does this challenge involve?"
          placeholderTextColor={theme.textSecondary}
          multiline
          numberOfLines={3}
          style={[
            styles.textArea,
            {
              color: theme.text,
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.cardBorder,
            },
          ]}
        />
      </View>

      <View style={styles.formGroup}>
        <ThemedText type="body" style={[styles.label, { color: theme.textSecondary }]}>
          {t.challenge.reward}
        </ThemedText>
        <View style={styles.rewardInputRow}>
          <Feather
            name="gift"
            size={20}
            color={theme.accent}
            style={styles.rewardIcon}
          />
          <TextInput
            value={reward}
            onChangeText={setReward}
            placeholder="What will you treat yourself to?"
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.rewardInput,
              {
                color: theme.text,
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.cardBorder,
              },
            ]}
          />
        </View>
      </View>

      <View style={styles.formGroup}>
        <ThemedText type="body" style={[styles.label, { color: theme.textSecondary }]}>
          {t.challenge.startDate}
        </ThemedText>
        <View
          style={[
            styles.dateDisplay,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.cardBorder,
            },
          ]}
        >
          <Feather name="calendar" size={20} color={theme.primary} />
          <ThemedText type="body">{startDate}</ThemedText>
        </View>
      </View>

      {isEditing ? (
        <View style={styles.deleteSection}>
          <Pressable
            onPress={handleReset}
            style={[
              styles.resetButton,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.accent,
              },
            ]}
          >
            <Feather name="refresh-cw" size={20} color={theme.accent} />
            <ThemedText type="body" style={{ color: theme.accent }}>
              {t.challenge.reset}
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={handleDelete}
            style={[
              styles.deleteButton,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: "#FF6B6B",
              },
            ]}
          >
            <Feather name="trash-2" size={20} color="#FF6B6B" />
            <ThemedText type="body" style={{ color: "#FF6B6B" }}>
              {t.challenge.delete}
            </ThemedText>
          </Pressable>
        </View>
      ) : null}
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  formGroup: {
    marginBottom: Spacing.xl,
  },
  label: {
    marginBottom: Spacing.sm,
    fontWeight: "500",
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: 16,
    textAlignVertical: "top",
  },
  rewardInputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  rewardIcon: {
    position: "absolute",
    left: Spacing.lg,
    zIndex: 1,
  },
  rewardInput: {
    flex: 1,
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingLeft: Spacing.lg + 28,
    paddingRight: Spacing.lg,
    fontSize: 16,
  },
  dateDisplay: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  deleteSection: {
    marginTop: Spacing["3xl"],
    paddingTop: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
    gap: Spacing.md,
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
});
