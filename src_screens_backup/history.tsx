import { StyleSheet, Text, View } from 'react-native'; // Componentes visuais e estilos

export default function History() { // Tela de histórico
  return (
    <View style={styles.container}> {/* Container principal da tela */}

      <Text style={styles.title}>
        Histórico
      </Text> {/* Título da tela */}

      <Text style={styles.text}>
        Aqui aparecerão os alertas enviados.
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

  text: { // Estilo do texto informativo
    color: '#cbd5e1',
    marginTop: 10,
  },
});