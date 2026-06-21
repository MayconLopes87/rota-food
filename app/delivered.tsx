import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DeliveredScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🎉</Text>

      <Text style={styles.title}>
        Pedido Entregue!
      </Text>

      <Text style={styles.subtitle}>
        Obrigado por comprar no RotaFood
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Avalie sua experiência</Text>

        <Text style={styles.stars}>
          ⭐⭐⭐⭐⭐
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/')}
      >
        <Text style={styles.buttonText}>
          Fazer novo pedido
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  icon: {
    fontSize: 70,
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    color: '#6B7280',
    marginTop: 10,
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 18,
    width: '100%',
    alignItems: 'center',
    marginBottom: 25,
  },

  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  stars: {
    fontSize: 38,
  },

  button: {
    backgroundColor: '#F97316',
    padding: 16,
    borderRadius: 14,
    width: '100%',
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },
});