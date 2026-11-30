// Points at the live GlobeAdmit API (the production deployment). Dev and prod
// both use it. To test against a local backend (port 8001), replace this with a
// URL the device can reach: the machine's LAN IP on a real device, 10.0.2.2 on
// the Android emulator. `localhost` does not work on a device.
export const API_BASE_URL = 'https://globeadmit.com/api/v1';
