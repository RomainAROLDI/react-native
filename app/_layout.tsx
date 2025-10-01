import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Accueil" }} />
      <Stack.Screen name="add" options={{ title: "Ajouter un obstacle" }} />
    </Stack>
  );
}
