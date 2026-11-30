/**
 * @format
 */

// Plain require()s, in this exact order, on purpose: `import` statements get
// hoisted above everything else by Babel, so an `import`-based LogBox setup
// here would still run after 'react-native-gesture-handler' below has
// already touched RN's deprecated DrawerLayoutAndroid export and fired the
// warning it's meant to suppress. require() calls execute exactly where
// they're written, so this ordering actually sticks.
const { LogBox } = require('react-native');
LogBox.ignoreLogs(['ImageBackground is deprecated', 'DrawerLayoutAndroid is deprecated']);

require('react-native-gesture-handler');
const { AppRegistry } = require('react-native');
const App = require('./App').default;
const { name: appName } = require('./app.json');

AppRegistry.registerComponent(appName, () => App);
