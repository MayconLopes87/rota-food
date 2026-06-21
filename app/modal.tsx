import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PaymentScreen() {
  const params = useLocalSearchParams();

  const store = params.store ? String(params.store) : 'Loja não informada';
  const items = params.items ? String(params.items) : 'Pedido não informado';
  const total = params.total ? String(params.total) : '0';

  function finishPayment(paymentMethod: string) {
    router.push({
      pathname: '/location',
      params: {
        store,
        items,
        total,
        paymentMethod,
      },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💳 Pagamento</Text>
      <Text style={styles.subtitle}>Escolha uma forma de pagamento</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.label}>Loja</Text>
        <Text style={styles.value}>{store}</Text>

        <Text style={styles.label}>Total</Text>
        <Text style={styles.total}>R$ {total},00</Text>
      </View>

      <TouchableOpacity style={styles.option} onPress={() => finishPayment('PIX')}>
        <Text style={styles.optionText}>⚡ PIX</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.option} onPress={() => finishPayment('Cartão')}>
        <Text style={styles.optionText}>💳 Cartão</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => finishPayment('Dinheiro na Entrega')}
      >
        <Text style={styles.optionText}>💵 Dinheiro na Entrega</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Voltar ao resumo</Text>
      </TouchableOpacity>

      <Text style={styles.info}>* Pagamento simulado para fins acadêmicos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7ED',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 31,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
    color: '#111827',
  },
  subtitle: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  label: {
    color: '#6B7280',
    fontWeight: '600',
    marginTop: 8,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 4,
  },
  total: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F97316',
    marginTop: 4,
  },
  option: {
    backgroundColor: '#F97316',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },
  optionText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F97316',
    padding: 15,
    borderRadius: 16,
    marginTop: 4,
  },
  backText: {
    color: '#F97316',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  info: {
    textAlign: 'center',
    marginTop: 20,
    color: '#6B7280',
  },
});