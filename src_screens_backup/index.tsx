// Importa componentes do React Native.
// Linking é usado para abrir links externos, como WhatsApp.
// StyleSheet cria os estilos da tela.
// Text exibe textos.
// TouchableOpacity cria botões clicáveis.
// View cria áreas/containers visuais.
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Importa a função que monta a mensagem de alerta com nome e localização.
import { createAlertMessage } from '../src/services/alertService';

// Importa a função que solicita e obtém a localização atual do usuário.
import { getCurrentLocation } from '../src/services/locationService';

// Define e exporta a tela principal do aplicativo.
export default function HomeScreen() {
  // Retorna o conteúdo visual que será exibido na tela.
  return (
    <View style={styles.container}>
      <Text style={styles.title}>HelpNow</Text>

      <Text style={styles.subtitle}>Seu botão de emergência</Text>

      <TouchableOpacity
        style={styles.sosButton}
        onPress={async () => {
          // Mostra no console que o botão SOS foi acionado.
          console.log('🚨 SOS acionado');

          // Busca a localização atual do usuário usando o serviço de localização.
          const location = await getCurrentLocation();

          // Se não conseguir obter localização, exibe alerta e interrompe a função.
          if (!location) {
            alert('Não foi possível obter a localização. Teste no celular com Expo Go.');
            return;
          }

          // Cria a mensagem de emergência com nome, latitude e longitude.
          const message = createAlertMessage({
            name: 'Maycon',
            latitude: location.latitude,
            longitude: location.longitude,
          });

          // Codifica a mensagem para que ela possa ser usada dentro de uma URL.
          const encodedMessage = encodeURIComponent(message);

          // Cria o link do WhatsApp com a mensagem já preenchida.
          const url = `https://wa.me/?text=${encodedMessage}`;

          // Abre o WhatsApp usando o link criado.
          Linking.openURL(url);
        }}
      >
        <Text style={styles.sosText}>SOS</Text>
      </TouchableOpacity>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuText}>Contatos de Emergência</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuText}>Histórico</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuText}>Configurações</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Cria os estilos utilizados pelos componentes da tela.
const styles = StyleSheet.create({
  container: {
    // Ocupa toda a tela disponível.
    flex: 1,

    // Define a cor de fundo da tela.
    backgroundColor: '#111827',

    // Centraliza os elementos na horizontal.
    alignItems: 'center',

    // Centraliza os elementos na vertical.
    justifyContent: 'center',

    // Adiciona espaçamento interno na tela.
    padding: 20,
  },

  title: {
    // Define o tamanho do texto do título.
    fontSize: 32,

    // Deixa o texto em negrito.
    fontWeight: 'bold',

    // Define a cor branca para o título.
    color: '#fff',
  },

  subtitle: {
    // Define o tamanho do subtítulo.
    fontSize: 16,

    // Define uma cor cinza clara para o subtítulo.
    color: '#cbd5e1',

    // Adiciona espaço abaixo do subtítulo.
    marginBottom: 40,
  },

  sosButton: {
    // Define a largura do botão.
    width: 180,

    // Define a altura do botão.
    height: 180,

    // Deixa o botão redondo.
    borderRadius: 90,

    // Define a cor vermelha do botão SOS.
    backgroundColor: '#dc2626',

    // Centraliza o texto SOS na horizontal.
    alignItems: 'center',

    // Centraliza o texto SOS na vertical.
    justifyContent: 'center',

    // Adiciona espaço abaixo do botão.
    marginBottom: 40,
  },

  sosText: {
    // Define o tamanho do texto SOS.
    fontSize: 42,

    // Deixa o texto em negrito.
    fontWeight: 'bold',

    // Define a cor branca para o texto.
    color: '#fff',
  },

  menu: {
    // Faz o menu ocupar toda a largura disponível.
    width: '100%',

    // Define espaçamento entre os botões.
    gap: 12,

    // Limita a largura máxima do menu.
    maxWidth: 320,
  },

  menuButton: {
    // Define a cor de fundo dos botões do menu.
    backgroundColor: '#1f2937',

    // Adiciona espaçamento interno nos botões.
    padding: 16,

    // Arredonda os cantos dos botões.
    borderRadius: 12,
  },

  menuText: {
    // Define a cor branca para o texto do menu.
    color: '#fff',

    // Centraliza o texto dentro do botão.
    textAlign: 'center',

    // Define o tamanho do texto.
    fontSize: 16,
  },
});