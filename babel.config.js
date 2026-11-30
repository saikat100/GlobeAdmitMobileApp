module.exports = {
  presets: [
    'module:@react-native/babel-preset',
    'nativewind/babel',
  ],
  // zod v4's ESM build uses `export * as core from '...'`, which needs this
  // plugin explicitly — @react-native/babel-preset doesn't include it.
  plugins: ['@babel/plugin-transform-export-namespace-from'],
};
