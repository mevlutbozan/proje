import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainTabNavigator from "@/navigation/MainTabNavigator";
import ChallengeEditorScreen from "@/screens/ChallengeEditorScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type RootStackParamList = {
  Main: undefined;
  ChallengeEditor: { challengeId?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions({ transparent: false });

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChallengeEditor"
        component={ChallengeEditorScreen}
        options={{
          presentation: "modal",
          ...screenOptions,
          headerTitle: "New Challenge",
        }}
      />
    </Stack.Navigator>
  );
}
