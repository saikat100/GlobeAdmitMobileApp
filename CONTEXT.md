# GlobeAdmitMobileApp — Context

React Native mobile app for **GlobeAdmit**, a marketplace where students and guardians book study-abroad services (visa processing, university applications, legal support, translation, immigration advice, health insurance) from verified agencies. Currently a **browse-and-sign-in** app: public discovery screens plus auth. Its copy and vocabulary follow the brand guide below; the visual design (indigo/cyan theme) has not been redesigned to match the web app's cobalt/orange look. It talks to the production `GlobeAdmitBackend`.

Sibling repos (each has its own git):

| Folder | What | Remote |
|---|---|---|
| `GlobeAdmitMobileApp` (this) | React Native app | — (history: "Initial commit" → "hero section complete") |
| `GlobeAdmitBackend` | Express + Prisma + MySQL API | `saikat100/GlobeAdmitBackend` |
| `GlobeAdmitFrontend` | React + Vite web app | `saikat100/GlobeAdmitFrontend` |

## Business

**GlobeAdmit** is a multi-vendor marketplace for **students going abroad to study**. Students and guardians (USER) book services from verified agencies (AGENCY); admins (ADMIN) run the platform. Domain: globeadmit.

Service categories (seeded in `GlobeAdmitBackend/prisma/seed.ts`):

1. Visa Processing
2. University Application
3. Legal Support
4. Document Translation
5. Immigration Consultation
6. Health Insurance

Sister business: **Dayfuna** (stays & travel). It is a separate product with its own apps, databases, repos and deployments; none of its vocabulary belongs in GlobeAdmit.

## Naming quirk

The project was created from the RN template as `AwesomeApp`. `app.json` has `name: "AwesomeApp"`, `displayName: "GlobeAdmit"`, Android `applicationId` / iOS bundle id are `com.globeadmit.app`, and the native projects are `ios/AwesomeApp*` and `android/`. `package.json` name is also `AwesomeApp`. Do not rename the `name` field without updating native projects.

## Stack

React Native 0.87, React 19.2, TypeScript 6, React Navigation 7 (native-stack + bottom-tabs), NativeWind 4 (Tailwind 3 classes in RN), `lucide-react-native` icons, React Hook Form + Zod, Axios, AsyncStorage v3 (tokens), `react-native-linear-gradient`, `react-native-svg`, `react-native-gesture-handler`, `react-native-safe-area-context`, `react-native-screens`, `react-native-image-picker`, `@react-native-documents/picker` and `react-native-image-picker` (installed and linked natively, not used in JS yet), `react-native-edge-to-edge`. Node >= 22.11. iOS uses CocoaPods via Bundler (`vendor/bundle` holds locally installed gems; Ruby 2.6 path).

## Commands

| Command | Purpose |
|---|---|
| `npm start` | Metro bundler |
| `npm run ios` / `npm run android` | Build and run on simulator/emulator |
| `bundle install` then `bundle exec pod install` (in `ios/`) | Install iOS native deps (first clone / after native dep changes) |
| `npm run lint` | ESLint |
| `npm test` | Jest (only the template `__tests__/App.test.tsx`) |

## Backend connection

`src/config/env.ts`: `API_BASE_URL = 'https://globeadmit.com/api/v1'` — dev and prod both hit the **live** API. To use the local backend (port 8001) change this constant to a URL the device can reach (a real device needs the machine's LAN IP; the Android emulator uses `10.0.2.2`; `localhost` won't work).

## Layout

```
index.js                 # entry; LogBox ignores via require() BEFORE gesture-handler (order matters)
App.tsx                  # SafeAreaProvider → AuthProvider → NavigationContainer; shows SplashScreen while auth loads
global.css, tailwind.config.js, nativewind-env.d.ts, babel/metro config   # NativeWind setup
src/
  api/                   # agency, auth, blog, category, service (+ client.ts); only what the screens call
  components/
    ui/                  # Avatar, Badge, BottomSheet, Button, Chip, EmptyState, Header, Input, RatingStars, Screen, SearchBar, Skeleton
    service/ agency/     # ServiceCard, CategoryCard, AgencyCard
  config/env.ts          # API base URL
  context/AuthContext.tsx
  hooks/                 # useApi, useDebounce, usePaginatedList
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

Implemented UI: browse services/agencies/blogs, detail pages, search/filter, auth flows, account tab. There is no booking flow, dashboard, messages, documents or notifications UI: the Account menu rows and "Book this service" show an honest "not in the app yet, use the website" alert. The unused API modules for those features (booking, payment, review, chat, document, notification, upload, user, admin) were removed as dead code; recover them from git history when those screens are built. Role dashboards (AGENCY/ADMIN) exist only on the web frontend.

## Gotchas

- Dev builds hit production data; be careful with register/login test accounts.
- `npm test` fails at `import './global.css'` (the Jest preset has no CSS transform); the template test is not a working check.
- `ios/AwesomeApp/LaunchScreen.storyboard` shows "GlobeAdmit"; Podfile.lock still pins the native pickers, so remove those packages only together with a `pod install`.
- `.gitignore` should keep `ios/Pods`, `ios/build`, `android/build` and `vendor/bundle` out of git — verify before committing.
- Git identity for commits/pushes is `saikat100` — no Claude attribution.

## Brand & copy guide

**What GlobeAdmit is.** A marketplace for students going abroad to study: students and guardians book services from verified agencies (education consultancies, visa and immigration firms, law chambers, certified translation bureaus, insurance brokers). Admins run the platform.

- Tagline and hero heading: **Every step of studying abroad. One place.**
- Settings default tagline: "Everything you need to study abroad, in one place"
- Meta description: "Book verified agencies for student visas, university applications, legal support, document translation, immigration advice and health insurance — all in one place."
- Tone: plain, calm, reassuring and specific; students are anxious and deadline-driven. Sentence case for UI text. Buttons name their action ("Find a service", "Upload document"). Errors name the problem and the recovery. Markets: Bangladeshi students (BDT) heading to the UK, Canada, Australia, USA, Germany, Malaysia, Japan and similar.

| Use this | Never use that |
|---|---|
| service | listing, product, package |
| agency | host, vendor, provider |
| student (or guardian) | client, guest, customer |
| booking | reservation, stay, trip |
| documents, status | attachments, "stage" invented in copy |

Never use Dayfuna vocabulary (apartment, house rental, hotel, stay, trip, travel package, host, guest, check-in/check-out, per night). Navigation says "Services" and "Agencies". Route paths and API/type names (`USER`, `AGENCY`, `/agency/clients`) stay as they are.

Categories (exactly six): Visa Processing, University Application, Legal Support, Document Translation, Immigration Consultation, Health Insurance.

Roles in UI labels: `USER` = Student/Guardian, `AGENCY` = Agency, `ADMIN` = Admin.

Features that exist: browse and search services and agencies, book a service, upload documents per booking, chat per booking, booking status stages, reviews with agency replies, notifications, blog, admin management. Features that do NOT exist: an online payment gateway (payment status is only recorded on a booking), guaranteed visa or admission outcomes, scholarships or loans, instant refunds, 24/7 live chat. Never write invented statistics, testimonials or awards.

Where copy lives: `src/screens/public/HomeScreen.tsx` (hero, how it works, trust strip), `src/screens/auth/*` (auth and account-type copy), `src/screens/public/AccountScreen.tsx` (role labels, not-in-the-app alerts), `src/components/service/CategoryCard.tsx` (six category icons), `src/hooks/useApi.ts` (fallback error), `app.json`, `android/app/src/main/res/values/strings.xml`, `ios/AwesomeApp/Info.plist` and `LaunchScreen.storyboard` (app name).

## Dead-code policy

Check with `npm install --ignore-scripts`, `npx tsc --noEmit --noUnusedLocals --noUnusedParameters` and `npx -y knip`, then confirm each finding with grep. Native-module dependencies (`@react-native-documents/picker`, `react-native-image-picker`, `react-native-edge-to-edge`) are kept even though knip reports them unused, because iOS Podfile.lock and Android config reference them.
