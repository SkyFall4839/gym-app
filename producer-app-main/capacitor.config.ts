import type { CapacitorConfig } from '@capacitor/cli';

// Capacitor packages the built Angular app (webDir) into the Android and iOS apps.
const config: CapacitorConfig = {
  appId: 'com.offrify.gymleague.producer',
  appName: 'GymLeague Producer',
  webDir: 'dist/producer-app/browser',
};

export default config;
