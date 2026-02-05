# POC — iMessage Extension + App Clip Integration (in React Native Project)

## Overview
This proof‑of‑concept demonstrates a media‑sharing flow where:
- A **native iMessage Extension** lets the sender pick a local asset and sends an `MSMessage` containing a **URL payload**.
- The recipient taps the message bubble and iOS invokes the **App Clip**, which **parses the URL** and renders the corresponding asset in a React Native UI.

React Native version: **0.83.1** (New Architecture enabled)

## Targets (Single Workspace)
All targets live in the same workspace: `ios/RNPOC.xcworkspace`.
- **Main App**: `RNPOC`
- **App Clip**: `NitroClip`
- **iMessage Extension**: `NitroExtension`

## Deep Link Contract
The payload uses a universal link with a query param:

```
https://awaisalikolachi.vercel.app/clip?id=asset1
```

Asset IDs must match the names of images added to the **App Clip** and **Extension** asset catalogs.

## Architecture & Code Sharing
- **Separate JS entry points**:
  - Main app: `index.js` → `src/App.tsx`
  - App Clip: `index.clip.js` → `src/AppClip.tsx`
- **Shared pure‑RN UI**:
  - `src/shared/AssetViewer.tsx`
  - `src/shared/AssetImage.tsx`
- **Routing**:
  - Main app uses React Navigation (`RootNavigator`) with URL parsing from `src/utils/helper.ts`.
  - App Clip uses a minimal internal parser (no navigation library in App Clip).
- **Native App Clip handoff**:
  - `ios/NitroClip/SceneDelegate.swift` captures the invocation URL from `NSUserActivity`.
  - The URL is passed to RN via `BridgeManager.shared.initialURL` and `initialProperties`.
- **iMessage Extension**:
  - Native UI renders asset buttons and composes an `MSMessage` with a URL payload and `MSMessageTemplateLayout`.
  - When a bubble is tapped, the extension calls `extensionContext?.open(url, ...)` to launch the App Clip.

## Bundle Size Optimization (App Clip)
The App Clip stays small via:
- **Dedicated entry file** `index.clip.js` avoids bundling main‑app screens.
- **Minimal dependencies** in App Clip UI (no React Navigation in the clip).
- Shared UI in `src/shared/` is lightweight and reusable.
- **Assets** are small **compressed PNGs** (total 146kb).
- **Final AppClip Size:** 4.2 MB (Final size after archiving and App Thinning; see **App Size Report File** `docs/App Thinning Size Report.txt`)
- We can further reduce final clip size by using images from newtwork instead local assets.

**NitroClip Build Phase (Bundle Script)**
The NitroClip target includes a Run Script build phase that bundles `index.clip.js`:

```sh
set -e

WITH_ENVIRONMENT="$REACT_NATIVE_PATH/scripts/xcode/with-environment.sh"
REACT_NATIVE_XCODE="$REACT_NATIVE_PATH/scripts/react-native-xcode.sh"

/bin/sh -c "ENTRY_FILE=index.clip.js BUNDLE_OUTPUT=$CONFIGURATION_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH/main.jsbundle $WITH_ENVIRONMENT $REACT_NATIVE_XCODE"
```

## Extension Memory Usage Limits
Apple limits app extension's mmemory budget, keeping that in mind;
- **NitroExtension** uses memory under 10 MBs, making its load time faster and improves performance

## Associated Domains
Associated Domains are configured as:
- Main app: `applinks:awaisalikolachi.vercel.app`
- App Clip: `appclips:awaisalikolachi.vercel.app`

AASA file structure used by the domain:

```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "<TEAM_ID>.com.rnpocnitro",
        "paths": ["/app/*"]
      }
    ]
  },
  "appclips": {
    "apps": [
      "<TEAM_ID>.com.rnpocnitro.Clip"
    ]
  }
}
```

> Note: Per Apple’s App Clip behavior, if the **full app is installed**, iOS launches the full app instead of the App Clip for invocations.

## Running Targets (Simulator)
Targets are run from Xcode schemes in `ios/RNPOC.xcworkspace`.

Install dependencies first:
```sh
yarn install
npx pod-install
yarn ios or run from xcode

```

### 1) Main App (`RNPOC`)
- Scheme: **RNPOC**
- Run on simulator

### 2) App Clip (`NitroClip`)
- Scheme: **NitroClip**
- Uses an **Invocation URL** set in the scheme’s Run settings
 - Run on simulator

Example invocation URL:
```
https://awaisalikolachi.vercel.app/clip?id=asset1
```

### 3) iMessage Extension (`NitroExtension`)
- Scheme: **NitroExtension**
- Messages launches on run
- Extension is enabled in Messages


## Test Flow (End‑to‑End)
1. Use **NitroExtension** to send a message with a URL payload.
2. On a **receiver** device/simulator **without the full app installed**, tap the bubble.
3. The App Clip should open and render the asset by ID.

## Assets
Add the same asset names to:
- `ios/NitroExtension/Assets.xcassets`
- `ios/NitroClip/Assets.xcassets`

Example IDs in this POC:
- `asset1`
- `asset2`
- `asset3`

## Folder Map (Relevant)
```
index.js
index.clip.js
src/
  App.tsx
  AppClip.tsx
  navigation/
  screens/
  shared/
  utils/
ios/
  NitroClip/
  NitroExtension/
  RNPOC/
```

## Notes
- TypeScript is used for all RN code.
- App Groups are not used in this POC; the asset ID is carried in the URL payload.
- Full end‑to‑end testing on real devices is best done via TestFlight with both the app and the App Clip configured.
- The iMessage Extension uses native UI because app extensions prohibit APIs like `UIApplication.shared`, which many RN modules touch and can trigger runtime errors in an extension context. [Apple docs ref](https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/ExtensionOverview.html#//apple_ref/doc/uid/TP40014214-CH2-SW2). `Build Error: 'sharedApplication' is unavailable: not available on iOS (App Extension) - Use view controller based solutions where appropriate instead.`
