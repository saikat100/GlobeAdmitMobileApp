// NativeWind's babel/JSX transform (react-native-css-interop) pulls in
// react-native-reanimated + react-native-worklets as JS-only dependencies —
// we don't use either directly. Both ship podspecs that hard-assert a
// react-native version range (0.83–0.86) older than this app's 0.87, which
// blocks `pod install`. Disable native autolinking for them since only their
// JS (the worklets Babel plugin + css-interop's jsx-runtime) is needed.
module.exports = {
  dependencies: {
    'react-native-reanimated': {
      platforms: { ios: null, android: null },
    },
    'react-native-worklets': {
      platforms: { ios: null, android: null },
    },
  },
};
