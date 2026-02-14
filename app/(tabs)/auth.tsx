import React, { useEffect } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { configureGoogleSignin } from "../../googleCode/google-signin";
import { useGoogleAuth } from "../../googleCode/useGoogleAuth";

const AuthTab = () => {
  const {
    userInfo,
    isSigningIn,
    signIn,
    signOut,
    revokeAccess,
    getCurrentUser,
  } = useGoogleAuth();

  useEffect(() => {
    configureGoogleSignin();
  }, []);

  return (
    <View style={styles.container}>
      {userInfo ? (
        <View>
          <Text style={styles.text}>Welcome, {userInfo.user.name}!</Text>
          <Button title="Sign Out" onPress={signOut} disabled={isSigningIn} />
          <Button
            title="Revoke Access"
            onPress={revokeAccess}
            disabled={isSigningIn}
          />
          <Button title="Get Current User" onPress={getCurrentUser} />
        </View>
      ) : (
        <Button
          title="Sign In with Google"
          onPress={signIn}
          disabled={isSigningIn}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
});

export default AuthTab;
