import React, { useState, useContext, useCallback } from "react";
import { View, Modal, FlatList, Pressable, StyleSheet, TouchableOpacity, Platform, StatusBar, Dimensions } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { LanguageContext } from "@/context/LanguageContext";
import { Language } from "@/lib/i18n";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export function LanguageSwitcher() {
  const { theme } = useTheme();
  const { language, setLanguage, languages, t } = useContext(LanguageContext);
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const handleOpenModal = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalVisible(false);
  }, []);

  const handleSelectLanguage = useCallback((lang: Language) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLanguage(lang.code);
    setModalVisible(false);
  }, [setLanguage]);

  const renderLanguageItem = useCallback(({ item }: { item: Language }) => {
    const isSelected = item.code === language;
    return (
      <Pressable
        onPress={() => handleSelectLanguage(item)}
        style={({ pressed }) => [
          styles.languageItem,
          {
            backgroundColor: isSelected 
              ? theme.primary + "25" 
              : pressed 
                ? theme.backgroundSecondary 
                : "transparent",
            borderColor: isSelected ? theme.primary : theme.cardBorder,
            borderWidth: isSelected ? 2 : 1,
          },
        ]}
        testID={`language-option-${item.code}`}
      >
        <View style={styles.languageInfo}>
          <ThemedText type="body" style={{ fontWeight: isSelected ? "700" : "500" }}>
            {item.nativeName}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {item.name}
          </ThemedText>
        </View>
        {isSelected ? (
          <View style={[styles.checkCircle, { backgroundColor: theme.primary }]}>
            <Feather name="check" size={14} color="#FFFFFF" />
          </View>
        ) : null}
      </Pressable>
    );
  }, [language, theme, handleSelectLanguage]);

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
        animationType="slide"
        transparent={true}
        statusBarTranslucent={true}
        onRequestClose={handleCloseModal}
        hardwareAccelerated={true}
      >
        <View style={styles.modalRoot}>
          <Pressable 
            style={styles.modalBackdrop} 
            onPress={handleCloseModal}
          />
          <View 
            style={[
              styles.modalContainer, 
              { 
                backgroundColor: theme.backgroundRoot,
                paddingBottom: insets.bottom + Spacing.lg,
                maxHeight: SCREEN_HEIGHT * 0.75,
              }
            ]}
          >
            <View style={[styles.modalHandle, { backgroundColor: theme.textSecondary + "40" }]} />
            
            <View style={[styles.modalHeader, { borderBottomColor: theme.cardBorder }]}>
              <ThemedText type="h3" style={{ fontWeight: "700" }}>
                {t.profile.selectLanguage}
              </ThemedText>
              <Pressable 
                onPress={handleCloseModal}
                style={({ pressed }) => [
                  styles.closeButton,
                  { backgroundColor: pressed ? theme.backgroundSecondary : "transparent" }
                ]}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Feather name="x" size={24} color={theme.text} />
              </Pressable>
            </View>
            
            <FlatList
              data={languages}
              renderItem={renderLanguageItem}
              keyExtractor={(item) => item.code}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={true}
              initialNumToRender={15}
              maxToRenderPerBatch={10}
              windowSize={5}
              getItemLayout={(_, index) => ({
                length: 72,
                offset: 72 * index,
                index,
              })}
            />
          </View>
        </View>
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
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    overflow: "hidden",
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  closeButton: {
    padding: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  languageItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
    minHeight: 64,
  },
  languageInfo: {
    flex: 1,
    gap: 2,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
