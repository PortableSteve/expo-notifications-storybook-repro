# expo-notifications with storybook web issue reproduction

```bash
npm install
npm run storybook-dev
```

Errors displayed:

```
│  Build failed with 3 errors:

│  [MISSING_EXPORT] Error: "getDevicePushTokenAsync" is not exported by
│  "node_modules/expo-notifications/build/getDevicePushTokenAsync.web.js".
│  ╭─[ node_modules/expo-notifications/build/index.js:10:10 ]
│  │
│  10 │ export { getDevicePushTokenAsync } from './getDevicePushTokenAsync';
│  │          ───────────┬───────────
│  │                     ╰───────────── Missing export
│  ────╯
```
