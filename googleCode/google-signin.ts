import { GoogleSignin } from "@react-native-google-signin/google-signin";

export const configureGoogleSignin = () => {
  GoogleSignin.configure({
    webClientId:
      "YOU_WEB_CLIENT_ID.apps.googleusercontent.com",
    offlineAccess: false,
    iosClientId:
      "YOU_IOS_CLIENT_ID.apps.googleusercontent.com",
  });
};
