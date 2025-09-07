// services/wifi.js
import { Platform } from "react-native";

export async function wifiScan() {
  if (Platform.OS !== "android") return [];
  // mock: pretend we found two device APs
  await new Promise((r) => setTimeout(r, 500));
  return ["BMS-1234", "BMS-5678"];
}

export async function wifiJoinKnownSsid({ ssid }) {
  // iOS: will use NEHotspotConfiguration; Android: connect to AP
  await new Promise((r) => setTimeout(r, 600));
  return { connected: !!ssid };
}

export async function deviceProvisionOverHttp({
  deviceIp = "192.168.4.1",
  ssid,
  password,
  claimCode,
  backendUrl,
}) {
  // mock: simulate a successful POST to device
  await new Promise((r) => setTimeout(r, 800));
  return !!(deviceIp && ssid && password);
}
