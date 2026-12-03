# Eagle Eye Android

A Capacitor Android visual security assistant and simulation dashboard.

## Features

- Responsive tactical interface
- Simulated camera zones and scenarios
- Live rear/environment webcam mode
- Repeating visual scans
- Detection event log and threat level
- Text-to-speech and voice dictation support
- Optional Gemini multimodal analysis

## Setup

Requirements: Node.js 20+, Android Studio, Android SDK 35, JDK 21.

```bash
npm install
npm run build
npm run android:init
npm run android:apk
```

Open `android/` in Android Studio to run on an emulator or connected device.

## Safety

This is an awareness and screening demonstration. It is not a weapon, targeting, or autonomous enforcement system. It must not control weapons or vehicles, identify protected attributes, authorize force, or make arrests. Prefer a backend proxy for production API keys.
