# FIU — React Native example

Example mobile app built with [Expo](https://expo.dev) and [expo-router](https://docs.expo.dev/router/introduction/). It demonstrates a gamified curriculum flow (concepts, lessons, topics), progress UI, and tabs tailored as an **FIU**-styled learning demo.

Not affiliated with Florida International University unless your deployment says otherwise—this repo is a **sample** UI and structure for teaching or portfolio use.

## Prerequisites

- Node.js (see `.nvmrc` if you use `nvm`)
- npm

## Configuration

Auth and backend use **Clerk** and **Convex**. Create a `.env` in the project root (do not commit secrets) with at least:

- `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` — Clerk publishable key for the app

For Convex, follow the Convex dashboard / CLI setup for this project and set any additional variables your deployment expects (e.g. webhook secrets on the server).

## Run locally

```bash
npm install
npx expo start
```

Then open in Expo Go, an emulator, or a development build as described in the [Expo docs](https://docs.expo.dev/).

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm start`    | Start Metro / Expo       |
| `npm run ios`  | Open iOS simulator       |
| `npm run android` | Open Android emulator |
| `npm run web`  | Run web target           |
| `npm run lint` | ESLint via Expo          |
