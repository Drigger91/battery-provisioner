import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import BLEProvisionScreen from "../screens/BLEProvisionScreen";
import WiFiProvisionScreen from "../screens/WiFiProvisionScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Add Device" }}
        />
        <Stack.Screen
          name="BLEProvision"
          component={BLEProvisionScreen}
          options={{ title: "BLE Provisioning" }}
        />
        <Stack.Screen
          name="WiFiProvision"
          component={WiFiProvisionScreen}
          options={{ title: "Wi-Fi Provisioning" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
