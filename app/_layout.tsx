import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Landing Page */}
      <Stack.Screen name="index" />

      {/* Auth Screens */}
      <Stack.Screen name="LoginScreen" />
      <Stack.Screen name="LoginOTP" />
      <Stack.Screen name="RegisterScreen" />
      <Stack.Screen name="RegisterOTP" />

      {/* Tabs */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
