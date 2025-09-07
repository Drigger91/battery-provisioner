// screens/BLEProvisionScreen.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
} from "react-native";
import { bleInit, bleScanStart, bleScanStop } from "../services/ble";

export default function BLEProvisionScreen() {
  const [scanning, setScanning] = useState(false);
  const [devices, setDevices] = useState([]);
  const [error, setError] = useState(null);

  async function startScan() {
    setError(null);
    await bleInit(); // no-op for now
    setScanning(true);
    const found = await bleScanStart(); // returns mock devices for now
    setDevices(found);
    setScanning(false);
  }

  async function stopScan() {
    await bleScanStop();
    setScanning(false);
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>
        BLE provisioning
      </Text>
      <Text style={{ color: "#4B5563", marginBottom: 16 }}>
        We’ll discover your battery over Bluetooth, then pair and send Wi-Fi
        credentials.
      </Text>

      <View style={{ flexDirection: "row", gap: 12 }}>
        <TouchableOpacity
          onPress={startScan}
          style={{ backgroundColor: "#111827", padding: 12, borderRadius: 10 }}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            {scanning ? "Scanning…" : "Start scan"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={stopScan}
          style={{ backgroundColor: "#e5e7eb", padding: 12, borderRadius: 10 }}
        >
          <Text style={{ color: "#111827", fontWeight: "600" }}>Stop</Text>
        </TouchableOpacity>
      </View>

      {scanning && <ActivityIndicator style={{ marginTop: 16 }} />}

      {error && (
        <Text style={{ color: "#b91c1c", marginTop: 12 }}>{error}</Text>
      )}

      <FlatList
        style={{ marginTop: 16 }}
        data={devices}
        keyExtractor={(item, idx) => item.id || String(idx)}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 12,
              borderWidth: 1,
              borderColor: "#e5e7eb",
              borderRadius: 10,
              marginBottom: 8,
            }}
          >
            <Text style={{ fontWeight: "600" }}>
              {item.name || "Unnamed device"}
            </Text>
            <Text style={{ color: "#6b7280", marginTop: 4 }}>{item.id}</Text>
          </View>
        )}
        ListEmptyComponent={
          !scanning ? (
            <Text style={{ color: "#6b7280", marginTop: 16 }}>
              No devices yet.
            </Text>
          ) : null
        }
      />
    </SafeAreaView>
  );
}
