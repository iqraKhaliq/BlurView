# Blur Navigation Issue Reproduction (iOS)

This repository is a **minimal reproducible project** demonstrating a bug in `@sbaiahmed1/react-native-blur` where the **blur intensity changes after navigation** on iOS.

The issue occurs when navigating between screens and returning back — the `BlurView` appears visually different despite using the same configuration.

---

## 📱 Problem Summary

- Blur renders correctly on initial load
- After navigating away and back, blur intensity changes
- Creates inconsistent UI behavior
- Observed only on **iOS**

---

## 🎯 Purpose

This project aims to:

- Reproduce the issue in isolation
- Provide a simple setup for debugging
- Help maintainers identify the root cause

---

## 🧪 Steps to Reproduce

1. Launch the app on iOS
2. Navigate to another screen
3. Navigate back
4. Observe the change in blur intensity

---

## 🚀 Getting Started

> **Prerequisite:** Ensure your environment is set up: https://reactnative.dev/docs/set-up-your-environment

### 1. Start Metro

```sh
npm start
# OR
yarn start
```

### 2. Run the App

#### iOS

```sh
bundle install
bundle exec pod install

npm run ios
# OR
yarn ios
```

#### Android

```sh
npm run android
# OR
yarn android
```

---

## 🏗️ Project Structure

```
src/
├── assets/           # Icons & images
│   ├── icons/
│   ├── images/
│   └── index.ts
│
├── components/       # Reusable UI components
│   ├── cards/
│   ├── headers/
│   ├── views/
│   ├── wrappers/
│   └── index.ts
│
├── constants/        # App constants & configs
│   ├── general.ts
│   ├── routes.ts
│   ├── types.ts
│   └── index.ts
│
├── helpers/          # Utility functions
│   ├── general.ts
│   └── index.ts
│
├── navigation/       # Navigation setup
│   ├── root-navigator.tsx
│   └── index.ts
│
├── screens/          # App screens
│   ├── provider/
│   ├── provider-details/
│   └── index.ts
│
├── theme/            # Styling & colors
│   ├── colors.ts
│   └── index.ts
```

---

## ⚙️ Tech Stack

- React Native (CLI)
- TypeScript
- React Navigation
- `@sbaiahmed1/react-native-blur`

---

## 🔄 Development Notes

- Uses **Fast Refresh** for instant updates during development
- Reload manually:
  - iOS: Press `R` in simulator
  - Android: Press `R` twice or open dev menu

---

## 📌 Notes

- Project is intentionally minimal
- Focus is strictly on reproducing blur inconsistency
- No unnecessary dependencies included

---

## 🤝 Contribution

Feel free to test, debug, or suggest fixes.  
Any insights into the root cause are highly appreciated.
