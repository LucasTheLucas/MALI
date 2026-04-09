import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack initialRouteName="index">
      <Stack.Screen name="index" options={{ title: "Home", headerShown: false }}/>
      <Stack.Screen name="mapa" options={{ title: "Mapa", headerShown: true }}/>
      <Stack.Screen name="menu" options={{ title: "Menu", headerShown: true }}/>
      <Stack.Screen name="relatorio" options={{ title: "Relatórios", headerShown: true }}/>
    </Stack>
  );
}

