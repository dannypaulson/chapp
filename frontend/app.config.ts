import 'tsx/cjs';
import { ExpoConfig, ConfigContext } from 'expo/config';

module.exports = ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
    name: "frontend",
    slug: "frontend",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      bundleIdentifier: process.env.EXPO_PUBLIC_AUTH0_CUSTOM_SCHEME,
      supportsTablet: true
    },
    android: {
      package: process.env.EXPO_PUBLIC_AUTH0_CUSTOM_SCHEME,
      adaptiveIcon: {
        backgroundColor: "#E6F4FE",
        foregroundImage: "./assets/android-icon-foreground.png",
        backgroundImage: "./assets/android-icon-background.png",
        monochromeImage: "./assets/android-icon-monochrome.png"
      },
      predictiveBackGestureEnabled: false
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    plugins: [
      [
        "react-native-auth0",
        {
          domain: process.env.EXPO_PUBLIC_AUTH0_DOMAIN,
          customScheme: process.env.EXPO_PUBLIC_AUTH0_CUSTOM_SCHEME
        }
      ]
    ],
    extra: {
      auth0Domain: process.env.EXPO_PUBLIC_AUTH0_DOMAIN,
      auth0ClientId: process.env.EXPO_PUBLIC_AUTH0_CLIENT_ID,
      customScheme: process.env.EXPO_PUBLIC_AUTH0_CUSTOM_SCHEME,
    }
  })
