// services/ble.js
export async function bleInit() {
  // placeholder for permission checks, adapter state, etc.
  return true;
}

export async function bleScanStart() {
  // return mock devices for now
  await new Promise((r) => setTimeout(r, 800));
  return [
    { id: "BLE-DEV-001", name: "BMS-1234" },
    { id: "BLE-DEV-002", name: "BMS-5678" },
  ];
}

export async function bleScanStop() {
  return true;
}

// later: export async function blePairAndSendWifi({ deviceId, ssid, password, claimCode, backendUrl }) { ... }
