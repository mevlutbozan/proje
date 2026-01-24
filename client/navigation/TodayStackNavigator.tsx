import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TodayScreen from "@/screens/TodayScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type TodayStackParamList = {
  Today: undefined;
};

const Stack = createNativeStackNavigator<TodayStackParamList>();

export default function TodayStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Today"
        component={TodayScreen}
        options={{
          headerTitle: "Today",
        }}
      />
    </Stack.Navigator>
  );
}
