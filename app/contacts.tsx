import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function OrderScreen() {
  const params = useLocalSearchParams();

  const store = params.store ? String(params.store) : 'Loja não informada';
  const items = params.items ? String(params.items) : 'Pedido não informado';
  const total = params.total ? String(params.total) : '0';

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>🧾 Resumo do Pedido</Text>
        <Text style={styles.subtitle}>Confira tudo antes de confirmar</Text>

        <View style={styles.cardHighlight}>
          <Text style={styles.label}>Loja</Text>
          <Text style={styles.storeName}>{store}</Text>
          <Text style={styles.deliveryText}>🕒 Entrega estimada: 30 a 45 min</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Itens selecionados</Text>
          <Text style={styles.value}>{items}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Endereço de entrega</Text>
          <Text style={styles.value}>📍 Rua Exemplo, 123 - Centro</Text>
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.label}>Valor total</Text>
          <Text style={styles.totalValue}>R$ {total},00</Text>
          <Text style={styles.smallText}>Pagamento será simulado na próxima etapa</Text>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusTitle}>Etapas do pedido</Text>
          <Text style={styles.status}>✅ Produtos selecionados</Text>
          <Text style={styles.status}>📍 Endereço informado</Text>
          <Text style={styles.status}>💳 Aguardando forma de pagamento</Text>
          <Text style={styles.status}>🏍️ Entrega será simulada no mapa</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: '/modal',
              params: {
                store,
                items,
                total,
              },
            })
          }
        >
          <Text style={styles.buttonText}>Confirmar e pagar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/')}
        >
          <Text style={styles.secondaryButtonText}>Alterar pedido</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.push('/')}
        >
          <Text style={styles.cancelButtonText}>Cancelar pedido</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF7ED',
  },
  container: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 35,
  },
  title: {
    fontSize: 31,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
    color: '#111827',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 24,
    color: '#6B7280',
  },
  cardHighlight: {
    backgroundColor: '#FFEDD5',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  totalCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#F97316',
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 5,
    fontWeight: '600',
  },
  storeName: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#111827',
  },
  deliveryText: {
    color: '#9A3412',
    fontWeight: 'bold',
    marginTop: 8,
  },
  value: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#111827',
    lineHeight: 24,
  },
  totalValue: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#F97316',
  },
  smallText: {
    color: '#6B7280',
    marginTop: 6,
  },
  statusBox: {
    backgroundColor: '#FFEDD5',
    padding: 16,
    borderRadius: 18,
    marginTop: 4,
    marginBottom: 20,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#9A3412',
  },
  status: {
    fontSize: 15,
    marginBottom: 6,
    color: '#7C2D12',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#F97316',
    padding: 17,
    borderRadius: 16,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F97316',
    padding: 15,
    borderRadius: 16,
    marginTop: 12,
  },
  secondaryButtonText: {
    color: '#F97316',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  cancelButton: {
    marginTop: 16,
  },
  cancelButtonText: {
    color: '#DC2626',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});