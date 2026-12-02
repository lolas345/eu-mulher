import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="signin" />
      <Stack.Screen name="sobre" />
      <Stack.Screen name="calendario" />
      <Stack.Screen name="(drawer)" />
    </Stack>
  );
}
