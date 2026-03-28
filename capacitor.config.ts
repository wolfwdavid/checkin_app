import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.checkin.app',
  appName: 'C.H.E.C.K.-I.N.',
  webDir: 'build',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#F7F6F2',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      backgroundColor: '#3E6178',
      style: 'LIGHT',
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon',
      iconColor: '#3E6178',
    },
  },
};

export default config;
