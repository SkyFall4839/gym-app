import type { CapacitorConfig } from '@capacitor/cli';

// Capacitor packages the built Angular app (webDir) into the Android and iOS apps.
const config: CapacitorConfig = {
  appId: 'com.offrify.gymleague.coach',
  appName: 'GymLeague Coach',
  webDir: 'dist/coach-app/browser',
};

export default config;
