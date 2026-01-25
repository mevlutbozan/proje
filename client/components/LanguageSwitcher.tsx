import React, { useState, useContext } from "react";
import { View, Modal, FlatList, Pressable, StyleSheet, TouchableOpacity } from "react-native";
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
      <TouchableOpacity
        onPress={handleOpenModal}
        style={styles.button}
        activeOpacity={0.7}
        hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        testID="button-language-switcher"
      >
        <Feather name="globe" size={24} color={theme.primary} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable 
          style={styles.modalOverlay} 
          onPress={() => setModalVisible(false)}
        >
          <View 
            style={[styles.modalContainer, { backgroundColor: theme.backgroundRoot }]}
            onStartShouldSetResponder={() => true}
          >
            <View style={[styles.modalHeader, { borderBottomColor: theme.cardBorder }]}>
              <ThemedText type="h3">{t.profile.selectLanguage}</ThemedText>
              <Pressable onPress={() => setModalVisible(false)}>
                <Feather name="x" size={24} color={theme.text} />
              </Pressable>
            </View>
            <FlatList
              data={languages}
              renderItem={renderLanguageItem}
              keyExtractor={(item) => item.code}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              style={{ maxHeight: 400 }}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: Spacing.sm,
    marginRight: Spacing.sm,
    marginTop: Spacing.lg,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContainer: {
    width: "100%",
    maxWidth: 360,
    borderRadius: BorderRadius.lg,
    maxHeight: "80%",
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
