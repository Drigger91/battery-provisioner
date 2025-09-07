// screens/WiFiProvisionScreen.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
} from "react-native";
import {
  wifiScan,
  wifiJoinKnownSsid,
  deviceProvisionOverHttp,
} from "../services/wifi";

export default function WiFiProvisionScreen() {
  const [ssidHint, setSsidHint] = useState("");
  const [homeSsid, setHomeSsid] = useState("");
  const [homePass, setHomePass] = useState("");
  const [status, setStatus] = useState("");

  async function handleScanAndroid() {
    setStatus("Scanning…");
    const ssids = await wifiScan();
    setStatus(`Found: ${ssids.join(", ") || "none"}`);
  }

  async function handleJoinAndConfigure() {
    setStatus("Joining device AP…");
    await wifiJoinKnownSsid({ ssid: ssidHint });
    setStatus("Sending Wi-Fi credentials to device…");
    const ok = await deviceProvisionOverHttp({
      deviceIp: "192.168.4.1",
      ssid: homeSsid,
      password: homePass,
      claimCode: "",
      backendUrl: "https://your.backend/api",
    });
    setStatus(
      ok
        ? "Provisioning sent. Device should enroll shortly."
        : "Provisioning failed."
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>
        Wi-Fi (AP mode) provisioning
      </Text>
      <Text style={{ color: "#4B5563", marginBottom: 16 }}>
        {Platform.OS === "android"
          ? "Scan for your device AP (BMS-xxxx), connect, then configure."
          : "Enter/scan the device SSID (BMS-xxxx), we will join it via the iOS system sheet and configure."}
      </Text>

      <View style={{ gap: 10 }}>
        <Text style={{ fontWeight: "600" }}>Device SSID (e.g., BMS-1234)</Text>
        <TextInput
          value={ssidHint}
          onChangeText={setSsidHint}
          placeholder="BMS-1234"
          style={inputStyle}
        />

        <Text style={{ fontWeight: "600", marginTop: 8 }}>
          Home/Office Wi-Fi SSID
        </Text>
        <TextInput
          value={homeSsid}
          onChangeText={setHomeSsid}
          placeholder="MyWiFi"
          style={inputStyle}
        />

        <Text style={{ fontWeight: "600" }}>Wi-Fi Password</Text>
        <TextInput
          value={homePass}
          onChangeText={setHomePass}
          placeholder="••••••••"
          style={inputStyle}
          secureTextEntry
        />
      </View>

      <View style={{ flexDirection: "row", gap: 12, marginTop: 16 }}>
        {Platform.OS === "android" && (
          <TouchableOpacity
            onPress={handleScanAndroid}
            style={{
              backgroundColor: "#e5e7eb",
              padding: 12,
              borderRadius: 10,
            }}
          >
            <Text style={{ fontWeight: "600", color: "#111827" }}>
              Scan (Android)
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={handleJoinAndConfigure}
          style={{ backgroundColor: "#111827", padding: 12, borderRadius: 10 }}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            Join & Configure
          </Text>
        </TouchableOpacity>
      </View>

      {!!status && (
        <Text style={{ marginTop: 16, color: "#374151" }}>{status}</Text>
      )}
    </SafeAreaView>
  );
}

const inputStyle = {
  borderWidth: 1,
  borderColor: "#e5e7eb",
  borderRadius: 10,
  paddingHorizontal: 12,
  paddingVertical: 10,
};
