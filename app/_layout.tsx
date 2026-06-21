import { Stack } from 'expo-router'; // Componente de navegação entre telas

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}> 
      <Stack.Screen name="index" /> 
    </Stack>
  );
}