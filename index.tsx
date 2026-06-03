import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, StatusBar} from 'react-native';
import { useRouter } from 'expo-router';

const InicioScreen: React.FC = () => {

  const router = useRouter();

  const cadastro =() => {
    router.push('../cadastro');
  }
  const login =() => {
    router.push('../login')
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Parte Superior: Logo e Slogan */}
      <View style={styles.headerContainer}>
        {/* Substitua por sua imagem de logo real se tiver */}
        {/* <Image source={require('./assets/logo.png')} style={styles.logo} /> */}
        
        <Text style={styles.logo}>Arandu</Text>
        <Text style={styles.slogan}>Transmita suas histórias</Text>
      </View>

      {/* Parte Central: Botões Principais */}
      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botaocadastro} onPress={cadastro}>
          <Text style={styles.cadastro}>Cadastre-se</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaologin} onPress={login}>
          <Text style={styles.login}>Login</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Tema claro
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  // Estilos do Cabeçalho
  headerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50, // Espaço extra no topo
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2C3E50', // Cor escura para contraste
    letterSpacing: 2,
  },
  slogan: {
    fontSize: 16,
    color: '#7F8C8D',
    marginTop: 8,
    fontStyle: 'italic',
  },

  // Estilos dos Botões Principais
  botoes: {
    paddingHorizontal: 10,
    marginBottom: 40,
  },
  botaocadastro: {
    backgroundColor: '#4A90E2', // Cor azul exemplo (ajuste conforme a cor real do app)
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  cadastro: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  botaologin: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4A90E2',
  },
  login: {
    color: '#4A90E2',
    fontSize: 18,
    fontWeight: '600',
  },

  // Estilos do Rodapé
  footerContainer: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  socialTitle: {
    fontSize: 14,
    color: '#95A5A6',
    marginBottom: 20,
  },
  socialIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  socialButton: {
    marginHorizontal: 20,
    padding: 10, // Área de toque maior
  },
  exitButton: {
    padding: 10,
  },
  exitText: {
    fontSize: 16,
    color: '#95A5A6',
    textDecorationLine: 'underline',
  },
});

export default InicioScreen;