import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="abo" />
        <Stack.Screen name="home" />
        <Stack.Screen name="results" />
        <Stack.Screen name="rezept" />
      </Stack>
    </>
  );
}
