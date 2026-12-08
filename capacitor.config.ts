import type { CapacitorConfig } from '@capacitor/cli';

// Capacitor packages the built Angular app (webDir) into the Android and iOS apps.
const config: CapacitorConfig = {
  appId: 'com.offrify.gymleague.gym',
  appName: 'GymLeague Gym',
  webDir: 'dist/gym-app/browser',
};

export default config;
