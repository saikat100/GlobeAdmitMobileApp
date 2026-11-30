# GlobeAdmit Mobile App

React Native app for **GlobeAdmit** — a marketplace for students studying abroad (visa processing, university application, legal support, document translation, immigration consultation, health insurance).

API: [saikat100/GlobeAdmitBackend](https://github.com/saikat100/GlobeAdmitBackend). Web: [saikat100/GlobeAdmitFrontend](https://github.com/saikat100/GlobeAdmitFrontend). See `CONTEXT.md` for the full project overview.

## Run

```sh
npm install
npm start            # Metro
npm run android      # or: npm run ios  (run `bundle install && cd ios && bundle exec pod install` first)
```

The API base URL is set in `src/config/env.ts`.
