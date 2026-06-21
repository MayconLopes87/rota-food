import { router, useFocusEffect } from 'expo-router'; // Navegação entre telas e atualização ao focar na tela
import { useCallback, useState } from 'react'; // Hooks do React
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'; // Componentes visuais
import { getAlertHistory } from '../src/services/historyService'; // Busca o histórico de alertas

type AlertHistory = { // Estrutura de um registro de alerta
  id: number;
  contact_name: string;
  contact_phone: string;
  latitude: number;
  longitude: number;
  status: string;
  created_at: string;
};

export default function HistoryScreen() {
  const [history, setHistory] = useState<AlertHistory[]>([]); // Armazena o histórico de alertas

  useFocusEffect( // Executa sempre que a tela recebe foco
    useCallback(() => {
      const data = getAlertHistory() as AlertHistory[]; // Busca os alertas salvos
      setHistory(data); // Atualiza a lista exibida
    }, [])
  );

  return (
    <View style={styles.container}> 

      <TouchableOpacity onPress={() => router.back()}> 
        <Text style={styles.back}>← Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Histórico de Alertas</Text>

      {history.length === 0 ? ( // Verifica se existe histórico
        <Text style={styles.empty}>Nenhum alerta enviado ainda.</Text>
      ) : (
        <FlatList
          data={history} // Lista de alertas
          keyExtractor={(item) => String(item.id)} // Chave única para cada item
          renderItem={({ item }) => ( // Monta cada card da lista
            <View style={styles.card}>
              <Text style={styles.status}>{item.status}</Text>

              <Text style={styles.info}>
                Contato: {item.contact_name}
              </Text>

              <Text style={styles.info}>
                Telefone: {item.contact_phone}
              </Text>

              <Text style={styles.info}>
                Localização: {item.latitude}, {item.longitude}
              </Text>

              <Text style={styles.date}>
                {new Date(item.created_at).toLocaleString('pt-BR')} 
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { // Container principal da tela
    flex: 1,
    backgroundColor: '#0b1020',
    padding: 20,
    paddingTop: 55,
  },

  back: { // Texto do botão voltar
    color: '#93c5fd',
    fontSize: 16,
    marginBottom: 20,
  },

  title: { // Título da tela
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  empty: { // Mensagem quando não existem alertas
    color: '#9ca3af',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 80,
  },

  card: { // Card de cada alerta
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1f2937',
  },

  status: { // Status do alerta
    color: '#f87171',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  info: { // Informações do alerta
    color: '#cbd5e1',
    fontSize: 14,
    marginBottom: 4,
  },

  date: { // Data do alerta
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 8,
  },
});