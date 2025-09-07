// screens/HomeScreen.js
import React from "react";
import { SafeAreaView, View, Text, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <View style={{ width: 420, maxWidth: "92%" }}>
        <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 24 }}>
          Add a new battery
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("BLEProvision")}
          style={{
            backgroundColor: "#111827",
            paddingVertical: 14,
            paddingHorizontal: 20,
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
            Provision via BLE
          </Text>
          <Text style={{ color: "#D1D5DB", marginTop: 6, fontSize: 13 }}>
            Discover device over Bluetooth and send Wi-Fi credentials (best for
            iOS + Android).
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("WiFiProvision")}
          style={{
            backgroundColor: "#111827",
            paddingVertical: 14,
            paddingHorizontal: 20,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
            Provision via Wi-Fi (AP mode)
          </Text>
          <Text style={{ color: "#D1D5DB", marginTop: 6, fontSize: 13 }}>
            Android can scan; iOS joins a known SSID (QR/manual), then
            configures.
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
