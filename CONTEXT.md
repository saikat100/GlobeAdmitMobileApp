# GlobeAdmitMobileApp — Context

React Native mobile app for **GlobeAdmit**, a multi-vendor service marketplace (visa, apartments, university applications, legal support, etc.). Currently a **browse-and-sign-in** app: public discovery screens plus auth. It talks to the production `GlobeAdmitBackend`.

Sibling repos (each has its own git):

| Folder | What | Remote |
|---|---|---|
| `GlobeAdmitMobileApp` (this) | React Native app | — (history: "Initial commit" → "hero section complete") |
| `GlobeAdmitBackend` | Express + Prisma + MySQL API | `saikat100/GlobeAdmitBackend` |
| `GlobeAdmitFrontend` | React + Vite web app | `saikat100/GlobeAdmitFrontend` |

## Business

**GlobeAdmit** is a multi-vendor marketplace for **students going abroad to study**. Clients (USER) book services from verified agencies (AGENCY); admins (ADMIN) run the platform. Domain: globeadmit.

Service categories (seeded in `GlobeAdmitBackend/prisma/seed.ts`):

1. Visa Processing
2. University Application
3. Legal Support
4. Document Translation
5. Immigration Consultation
6. Health Insurance

Sister business: **Dayfuna** (Airbnb-style stays & travel). The two products share the same codebase structure but are separate apps with separate databases, repos and deployments. Apartment Rental and Travel Packages belong to Dayfuna, not here.

## Naming quirk

The project was created from the RN template as `AwesomeApp`. `app.json` has `name: "AwesomeApp"`, `displayName: "GlobeAdmit"`, Android `applicationId` / iOS bundle id are `com.globeadmit.app` (so it installs next to the Dayfuna app), and the native projects are `ios/AwesomeApp*` and `android/`. `package.json` name is also `AwesomeApp`. Do not rename the `name` field without updating native projects.

## Stack

React Native 0.87, React 19.2, TypeScript 6, React Navigation 7 (native-stack + bottom-tabs), NativeWind 4 (Tailwind 3 classes in RN), `lucide-react-native` icons, React Hook Form + Zod, Axios, AsyncStorage v3 (tokens), `react-native-linear-gradient`, `react-native-svg`, `react-native-gesture-handler`, `react-native-safe-area-context`, `react-native-screens`, `react-native-image-picker`, `@react-native-documents/picker`, `date-fns`. Node >= 22.11. iOS uses CocoaPods via Bundler (`vendor/bundle` holds locally installed gems; Ruby 2.6 path).

## Commands

| Command | Purpose |
|---|---|
| `npm start` | Metro bundler |
| `npm run ios` / `npm run android` | Build and run on simulator/emulator |
| `bundle install` then `bundle exec pod install` (in `ios/`) | Install iOS native deps (first clone / after native dep changes) |
| `npm run lint` | ESLint |
| `npm test` | Jest (only the template `__tests__/App.test.tsx`) |

## Backend connection

`src/config/env.ts`: `API_BASE_URL = 'https://globeadmit.com/api/v1'` — dev and prod both hit the **live** API (there is no local backend wired in). Change this constant to point at a local server (on a real device use the machine's LAN IP; the Android emulator uses `10.0.2.2`; `localhost` won't work).

## Layout

```
index.js                 # entry; LogBox ignores via require() BEFORE gesture-handler (order matters)
App.tsx                  # SafeAreaProvider → AuthProvider → NavigationContainer; shows SplashScreen while auth loads
global.css, tailwind.config.js, nativewind-env.d.ts, babel/metro config   # NativeWind setup
src/
  api/                   # admin, agency, auth, blog, booking, category, chat, document, notification, payment, review, service, upload, user (+ client.ts)
  components/
    ui/                  # Avatar, Badge, BottomSheet, Button, Card, Chip, EmptyState, Header, Input, RatingStars, Screen, SearchBar, Skeleton
    service/ agency/     # ServiceCard, CategoryCard, AgencyCard
  config/env.ts          # API base URL
  context/AuthContext.tsx
  hooks/                 # useApi, useBooking, useDebounce, usePagination, usePaginatedList
  lib/                   # storage.ts (token storage), theme.ts (colors), utils.ts
  navigation/            # RootNavigator, TabNavigator, types.ts (typed params)
  screens/
    SplashScreen.tsx
    auth/                # Login, Register, ForgotPassword, ResetPassword
    public/              # Home, Services, Agencies, Blog, Account, ServiceDetail, AgencyProfile, BlogDetail
  types/index.ts
ios/  android/           # native projects
```

## Navigation

- `RootNavigator` (native stack, no headers): `Tabs`, `ServiceDetail {slug}`, `AgencyProfile {slug}`, `BlogDetail {slug}`, and a modal group: `Login`, `Register`, `ForgotPassword`, `ResetPassword {token?}`.
- `TabNavigator` (bottom tabs): `Home`, `Services {categoryId?, search?}`, `Agencies`, `Blog`, `Account`.
- Param types live in `src/navigation/types.ts` and are registered globally via `ReactNavigation.RootParamList`.

## Auth

- Tokens stored in AsyncStorage under `accessToken` / `refreshToken` (`lib/storage.ts`; keys must match `api/client.ts` and `AuthContext.tsx`).
- `api/client.ts`: Axios (15s timeout), adds Bearer token, on 401/403 (except login/register/refresh) refreshes via `POST /auth/refresh` with queued retries. On failure it clears tokens and emits a **session-expired event** (`onSessionExpired`) instead of redirecting, since RN has no router to reach from the client — `AuthContext` listens and resets state.
- Login/register are opened as modals from the Account tab or other gated actions.

## Current scope vs. backend

Implemented UI: browse services/agencies/blogs, detail pages, search/filter, auth flows, account tab. The API layer already covers bookings, payments, reviews, chats, documents, uploads and notifications, but **no screens use them yet** (no booking flow, dashboard, messages, documents UI). `useBooking` hook exists. Role dashboards (AGENCY/ADMIN) exist only on the web frontend.

## Gotchas

- Dev builds hit production data; be careful with register/login test accounts.
- `README.md` is the unmodified RN template and says nothing about GlobeAdmit.
- `.gitignore` should keep `ios/Pods`, `ios/build`, `android/build` and `vendor/bundle` out of git — verify before committing.
- Git identity for commits/pushes is `saikat100` — no Claude attribution.
