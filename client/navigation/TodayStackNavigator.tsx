import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TodayScreen from "@/screens/TodayScreen";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { LanguageContext } from "@/context/LanguageContext";

export type TodayStackParamList = {
  Today: undefined;
};

const Stack = createNativeStackNavigator<TodayStackParamList>();

export default function TodayStackNavigator() {
  const screenOptions = useScreenOptions();
  const { t } = useContext(LanguageContext);

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Today"
        component={TodayScreen}
        options={{
          headerTitle: t.tabs.today,
          headerLeft: () => <ThemeToggle />,
          headerRight: () => <LanguageSwitcher />,
        }}
      />
    </Stack.Navigator>
  );
}
