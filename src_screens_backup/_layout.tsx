import { Tabs } from 'expo-router'; // Componente que cria navegação por abas

export default function TabsLayout() { // Layout das abas do aplicativo
  return (
    <Tabs screenOptions={{ headerShown: false }}> {/* Oculta o cabeçalho padrão */}

      <Tabs.Screen
        name="index" // Arquivo da tela inicial
        options={{ title: 'Início' }} // Nome exibido na aba
      />

      <Tabs.Screen
        name="explore" // Arquivo da tela explore
        options={{ title: 'Contatos' }} // Nome exibido na aba
      />

      <Tabs.Screen
        name="history" // Arquivo da tela histórico
        options={{ title: 'Histórico' }} // Nome exibido na aba
      />

    </Tabs>
  );
}