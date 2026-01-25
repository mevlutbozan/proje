import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ProgressScreen from "@/screens/ProgressScreen";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { LanguageContext } from "@/context/LanguageContext";

export type ProgressStackParamList = {
  Progress: undefined;
};

const Stack = createNativeStackNavigator<ProgressStackParamList>();

export default function ProgressStackNavigator() {
  const screenOptions = useScreenOptions();
  const { t } = useContext(LanguageContext);

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          headerTitle: t.tabs.progress,
          headerLeft: () => <ThemeToggle />,
          headerRight: () => <LanguageSwitcher />,
        }}
      />
    </Stack.Navigator>
  );
}
