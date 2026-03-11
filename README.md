# PetShop (React Native)

PetShop is a React Native demo app for browsing pets, adding a pet with a photo, and managing a simple cart. It uses local state plus a lightweight remote layer to demonstrate app architecture, validation, and API wiring.

## Setup

### Prerequisites
- Node.js `>=18`
- npm or Yarn
- Xcode + CocoaPods (for iOS)
- Android Studio (for Android)

### Install dependencies
```sh
npm install
# or
yarn
```

### iOS pods
```sh
bundle install
bundle exec pod install
```

### Run the app
```sh
npm run android
# or
yarn android

npm run ios
# or
yarn ios
```

### Useful scripts
```sh
npm run start
npm run lint
npm run test
```

## Platform Details
- React Native `0.80.0`
- React `19.1.0`
- Android and iOS supported

## Key Libraries
- Navigation: `@react-navigation/native`, `@react-navigation/native-stack`
- Networking: `axios`
- State management: `zustand`
- Validation: `zod`
- Media: `react-native-image-picker`
- UI: `@react-native-vector-icons/ionicons`, `react-native-toast-message`

## Architecture Overview

```
src/
  view/                # Screens + UI components
    screens/           # Screen containers
    components/        # Reusable UI
  viewModel/           # Screen logic + orchestration
  store/               # zustand stores (cart, pets)
  service/remote/      # API clients, routes, models
  hooks/               # Shared hooks (image picker, etc.)
  constants/           # App strings, colors, images
  navigations/         # Navigation setup
```

Flow:
- Screens render UI and call `viewModel` functions.
- ViewModels handle validation, API calls, and store updates.
- `service/remote` contains axios setup, routes, and API wrappers.
- `store` (zustand) holds app state (pets, cart).

## Third‑Party APIs

This app uses public/mock APIs to simulate a backend:

- Dog CEO API (`https://dog.ceo/api`) for fetching random dog images.
- JSONPlaceholder API (`https://jsonplaceholder.typicode.com`) as a mock submit endpoint.

Reason: These APIs provide stable, free demo endpoints so the app can function without a custom backend. You can change the base URLs in `src/service/remote/utils/Constants.ts`.

