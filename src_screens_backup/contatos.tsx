import { StyleSheet, Text, View } from 'react-native'; // Componentes visuais e estilos

export default function Contacts() { // Tela de contatos
  return (
    <View style={styles.container}> {/* Container principal da tela */}

      <Text style={styles.title}>
        Contatos de Emergência
      </Text> {/* Título da tela */}

      <Text style={styles.text}>
        Aqui vamos cadastrar os contatos confiáveis.
      </Text> {/* Texto explicativo */}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { // Área principal da tela
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20,
  },

  title: { // Estilo do título
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  text: { // Estilo do texto descritivo
    color: '#cbd5e1',
    marginTop: 10,
  },
});