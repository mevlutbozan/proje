import React, { useState, useContext } from "react";
import { View, Modal, FlatList, Pressable, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { LanguageContext } from "@/context/LanguageContext";
import { Language } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { theme } = useTheme();
  const { language, setLanguage, languages, t } = useContext(LanguageContext);
  const [modalVisible, setModalVisible] = useState(false);

  const currentLanguage = languages.find((l) => l.code === language);

  const handleOpenModal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setModalVisible(true);
  };

  const handleSelectLanguage = (lang: Language) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLanguage(lang.code);
    setModalVisible(false);
  };

  const renderLanguageItem = ({ item }: { item: Language }) => (
    <Pressable
      onPress={() => handleSelectLanguage(item)}
      style={[
        styles.languageItem,
        {
          backgroundColor: item.code === language ? theme.primary + "20" : "transparent",
          borderColor: theme.cardBorder,
        },
      ]}
    >
      <View style={styles.languageInfo}>
        <ThemedText type="body" style={{ fontWeight: "600" }}>
          {item.nativeName}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {item.name}
        </ThemedText>
      </View>
      {item.code === language && (
        <Feather name="check" size={20} color={theme.primary} />
      )}
    </Pressable>
  );

  return (
    <>
      <Pressable onPress={handleOpenModal} style={styles.button}>
        <Feather name="globe" size={22} color={theme.primary} />
        <ThemedText type="small" style={{ color: theme.primary, marginLeft: 4 }}>
          {currentLanguage?.code.toUpperCase()}
        </ThemedText>
      </Pressable>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: theme.backgroundRoot }]}>
          <View style={[styles.modalHeader, { borderBottomColor: theme.cardBorder }]}>
            <ThemedText type="h3">{t.profile.selectLanguage}</ThemedText>
            <Pressable onPress={() => setModalVisible(false)}>
              <Feather name="x" size={24} color={theme.textPrimary} />
            </Pressable>
          </View>
          <FlatList
            data={languages}
            renderItem={renderLanguageItem}
            keyExtractor={(item) => item.code}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    borderBottomWidth: 1,
  },
  listContent: {
    padding: Spacing.lg,
  },
  languageItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
  },
  languageInfo: {
    gap: 2,
  },
});
