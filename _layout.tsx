import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Configuração da Tela de Login */}
      <Stack.Screen 
        name="index" // Isso refere-se ao arquivo app/index.tsx
        options={{
          headerShown: false, // Esconde o header padrão (Importantíssimo para sua tela)
          title: 'Login'
        }} 
      />
      
      {/* Exemplo de como seria a próxima tela (Dashboard/Home) */}
      <Stack.Screen 
        name="home" // Se você tiver um arquivo app/home.tsx
        options={{
          headerShown: true, // Nas próximas telas você pode querer o header de volta
          title: 'Início'
        }} 
      />
    </Stack>
  );
}