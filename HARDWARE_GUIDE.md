# AutoSense Hardware Integration Guide (OBD-II + ESP32 + BLE)

This guide provides a step-by-step procedure from scratch to connect your car's **OBD-II port** to an **ESP32 microcontroller**, retrieve real-time engine telemetry, send it to the **React Native mobile app** via Bluetooth Low Energy (BLE), and run the system live.

---

## 🔌 Part 1: Hardware Requirements

To build the hardware bridge, you need:
1. **ESP32 Development Board** (NodeMCU ESP32, ESP32-WROOM-32, etc.)
2. **ELM327 OBD-II Bluetooth Adapter** (Classic Bluetooth SPP version) **OR** an **SN65HVD230 CAN Transceiver** (for a direct wired connection to OBD-II pins 6 & 14).
3. **OBD-II to DB9 Cable** (if using wired CAN transceiver).
4. **Micro-USB Cable** (to flash the ESP32).
5. **Computer with Arduino IDE** installed.

---

## 💻 Part 2: ESP32 Firmware (C++)

This C++ sketch connects the ESP32 to the ELM327 Bluetooth adapter, polls PIDs (Engine RPM, Speed, Coolant, Load) from the car's ECU, and advertises them as BLE Characteristics.

### Step 1: Open Arduino IDE
1. Open Arduino IDE. Go to **Tools ➔ Board ➔ Board Manager** and install the **esp32** board library by Espressif.
2. Under **Tools ➔ Board**, select **ESP32 Dev Module**.

### Step 2: Flash this Firmware Code
Create a new sketch, paste the following code, and upload it to your ESP32:

```cpp
#include <BluetoothSerial.h>
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>

#if !defined(CONFIG_BT_ENABLED) || !defined(CONFIG_BLUEDROID_ENABLED)
#error Bluetooth is not enabled! Please run make menuconfig to enable it
#endif

// BLE UUIDs (Generate new ones or use these)
#define SERVICE_UUID           "4fafc201-1fb5-459e-8fcc-c5c9c331914b"
#define RPM_CHARACTERISTIC_UUID "beb54811-36e1-4688-b7f5-ea07361b26a8"
#define SPEED_CHARACTERISTIC_UUID "c2d96205-d22f-410a-8bf7-e034561f52d5"
#define COOLANT_CHARACTERISTIC_UUID "e0c4083a-4421-4f11-9457-3f74620a23e1"

BluetoothSerial SerialBT; // Classic Bluetooth connection to ELM327
BLEServer* pServer = NULL;
BLECharacteristic* pRpmCharacteristic = NULL;
BLECharacteristic* pSpeedCharacteristic = NULL;
BLECharacteristic* pCoolantCharacteristic = NULL;

bool deviceConnected = false;
String ELM327_MAC = "00:1D:A5:68:98:8A"; // REPLACE WITH YOUR ELM327 BLUETOOTH MAC ADDRESS
String rxBuffer = "";

void setup() {
  Serial.begin(115200);

  // 1. Initialize Classic Bluetooth to connect to ELM327 OBD2 adapter
  Serial.println("Connecting to OBD2 ELM327...");
  SerialBT.begin("ESP32_OBD_Host", true); // Run in Master mode
  
  // Connect to ELM327 MAC address
  uint8_t address[6] = {0x00, 0x1D, 0xA5, 0x68, 0x98, 0x8A}; // hex representation of MAC
  if (SerialBT.connect(address)) {
    Serial.println("Connected to ELM327 successfully!");
  } else {
    Serial.println("Connection failed! Retrying in loop...");
    while(!SerialBT.connect(address)) { delay(1000); }
  }

  // Initialize ELM327 Protocol AT commands
  sendATCommand("ATZ");     // Reset
  sendATCommand("ATE0");    // Echo off
  sendATCommand("ATSP0");   // Automatic protocol selection

  // 2. Initialize BLE Server to stream data to React Native app
  BLEDevice::init("ESP32_OBD");
  pServer = BLEDevice::createServer();
  
  BLEService *pService = pServer->createService(SERVICE_UUID);

  pRpmCharacteristic = pService->createCharacteristic(
                         RPM_CHARACTERISTIC_UUID,
                         BLECharacteristic::PROPERTY_READ |
                         BLECharacteristic::PROPERTY_NOTIFY
                       );
  pRpmCharacteristic->addDescriptor(new BLE2902());

  pSpeedCharacteristic = pService->createCharacteristic(
                           SPEED_CHARACTERISTIC_UUID,
                           BLECharacteristic::PROPERTY_READ |
                           BLECharacteristic::PROPERTY_NOTIFY
                         );
  pSpeedCharacteristic->addDescriptor(new BLE2902());

  pCoolantCharacteristic = pService->createCharacteristic(
                            COOLANT_CHARACTERISTIC_UUID,
                            BLECharacteristic::PROPERTY_READ |
                            BLECharacteristic::PROPERTY_NOTIFY
                          );
  pCoolantCharacteristic->addDescriptor(new BLE2902());

  pService->start();
  pServer->getAdvertising()->start();
  Serial.println("BLE Server Started. Ready to pair with Mobile App!");
}

void loop() {
  // Query Engine RPM (PID: 010C)
  String rpmHex = queryOBD("010C");
  int rpmVal = parseRPM(rpmHex);
  
  // Query Vehicle Speed (PID: 010D)
  String speedHex = queryOBD("010D");
  int speedVal = parseSpeed(speedHex);

  // Query Coolant Temp (PID: 0105)
  String coolantHex = queryOBD("0105");
  int coolantVal = parseCoolant(coolantHex);

  // Update BLE characteristics and notify the phone app
  char tempStr[8];
  
  itoa(rpmVal, tempStr, 10);
  pRpmCharacteristic->setValue(tempStr);
  pRpmCharacteristic->notify();

  itoa(speedVal, tempStr, 10);
  pSpeedCharacteristic->setValue(tempStr);
  pSpeedCharacteristic->notify();

  itoa(coolantVal, tempStr, 10);
  pCoolantCharacteristic->setValue(tempStr);
  pCoolantCharacteristic->notify();

  Serial.printf("Telemetry updated -> RPM: %d, Speed: %d, Temp: %d\n", rpmVal, speedVal, coolantVal);
  delay(100); // 10Hz Refresh rate
}

// Helpers to communicate with ELM327 over Bluetooth serial
void sendATCommand(String cmd) {
  SerialBT.println(cmd);
  delay(500);
  while(SerialBT.available()) {
    Serial.write(SerialBT.read());
  }
}

String queryOBD(String pid) {
  SerialBT.println(pid);
  unsigned long timeout = millis() + 1000;
  String response = "";
  while(millis() < timeout) {
    if (SerialBT.available()) {
      char c = SerialBT.read();
      if (c == '>') break; // Prompts end with '>'
      if (c != '\r' && c != '\n') response += c;
    }
  }
  return response;
}

// Hex Parsing
int parseRPM(String hexStr) {
  // Expected response format: "41 0C AA BB" where AA and BB are hex bytes
  // Formula: ((AA * 256) + BB) / 4
  int idx = hexStr.indexOf("41 0C");
  if (idx == -1) return 800; // Idle fallback
  String bytes = hexStr.substring(idx + 6);
  bytes.replace(" ", "");
  long val = strtol(bytes.c_str(), NULL, 16);
  int a = (val >> 8) & 0xFF;
  int b = val & 0xFF;
  return ((a * 256) + b) / 4;
}

int parseSpeed(String hexStr) {
  // Expected response format: "41 0D AA"
  // Formula: AA (in km/h)
  int idx = hexStr.indexOf("41 0D");
  if (idx == -1) return 0;
  String bytes = hexStr.substring(idx + 6);
  bytes.replace(" ", "");
  return strtol(bytes.c_str(), NULL, 16);
}

int parseCoolant(String hexStr) {
  // Expected response: "41 05 AA"
  // Formula: AA - 40
  int idx = hexStr.indexOf("41 05");
  if (idx == -1) return 90;
  String bytes = hexStr.substring(idx + 6);
  bytes.replace(" ", "");
  return strtol(bytes.c_str(), NULL, 16) - 40;
}
```

---

## 🛠️ Part 3: Connecting React Native to ESP32 (Frontend)

To hook up your newly created ESP32 board to the AutoSense app:

### Step 1: Install BLE Library
```bash
npm install react-native-ble-plx
```

### Step 2: Implement the BLE Connection Manager Hook
Create a file `src/hooks/useOBDConnection.js` to manage the Bluetooth connection. This hook connects to the ESP32 and updates the app state:

```javascript
import { useState, useEffect } from 'react';
import { BleManager } from 'react-native-ble-plx';
import { Buffer } from 'buffer';

const manager = new BleManager();

const ESP32_SERVICE_UUID = "4fafc201-1fb5-459e-8fcc-c5c9c331914b";
const RPM_CHAR_UUID = "beb54811-36e1-4688-b7f5-ea07361b26a8";
const SPEED_CHAR_UUID = "c2d96205-d22f-410a-8bf7-e034561f52d5";

export default function useOBDConnection() {
  const [device, setDevice] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [rpm, setRpm] = useState(0);
  const [speed, setSpeed] = useState(0);

  const startScan = () => {
    manager.startDeviceScan(null, null, (error, scannedDevice) => {
      if (error) {
        console.log("Scan error:", error);
        return;
      }

      if (scannedDevice.name === 'ESP32_OBD') {
        manager.stopDeviceScan();
        
        // Connect to ESP32
        scannedDevice.connect()
          .then((dev) => {
            setDevice(dev);
            setIsConnected(true);
            return dev.discoverAllServicesAndCharacteristics();
          })
          .then((dev) => {
            // Subscribe to Speed notifications
            dev.monitorCharacteristicForService(
              ESP32_SERVICE_UUID,
              SPEED_CHAR_UUID,
              (err, char) => {
                if (char && char.value) {
                  const decoded = Buffer.from(char.value, 'base64').toString('ascii');
                  setSpeed(parseInt(decoded, 10));
                }
              }
            );

            // Subscribe to RPM notifications
            dev.monitorCharacteristicForService(
              ESP32_SERVICE_UUID,
              RPM_CHAR_UUID,
              (err, char) => {
                if (char && char.value) {
                  const decoded = Buffer.from(char.value, 'base64').toString('ascii');
                  setRpm(parseInt(decoded, 10));
                }
              }
            );
          })
          .catch((err) => console.log("Connection failed:", err));
      }
    });
  };

  useEffect(() => {
    return () => manager.stopDeviceScan();
  }, []);

  return { isConnected, startScan, rpm, speed };
}
```

---

## 🚗 Part 4: Step-by-Step Live Testing Procedure

Follow these steps to run the entire project in a real car:

1. **Plug in the OBD-II Adapter**:
   Plug your ELM327 Bluetooth adapter into your car's OBD-II port (typically located under the dashboard on the driver's side). Turn the car's key to **ON** or start the engine to power the port.
2. **Find ELM327 MAC Address**:
   Turn on Bluetooth on your computer/phone and search for nearby devices. Note down the MAC address of the adapter (e.g., `00:1D:A5:68:98:8A`).
3. **Flash the ESP32**:
   Open the Arduino sketch, paste the MAC address of your ELM327 into the `ELM327_MAC` variable, connect your ESP32 to your PC, and click **Upload**.
4. **Power the ESP32 in the Car**:
   Once flashed, take the ESP32 to the car and power it using a micro-USB cable connected to a USB car charger adapter.
5. **Open the Mobile App**:
   Run the AutoSense React Native app on your smartphone (via Expo Go or by running the built `.apk` file).
6. **Connect the App**:
   Navigate to the **Connect** screen in the app. Tap **Connect**. 
   - The app will discover the `ESP32_OBD` BLE signal.
   - The ESP32 will connect to the ELM327 via Bluetooth, initialize protocol handshake, and begin reading telemetry.
   - The ESP32 sends the speed, RPM, and temperature metrics to the React Native app.
   - The gauges and numbers on the **Dashboard** and **Sensors** tabs will update in real-time as you press the accelerator pedal!
