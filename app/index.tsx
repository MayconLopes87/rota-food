import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const stores = [
  {
    id: 1,
    name: '🍔 Burger House',
    category: 'Lanches',
    description: 'Hambúrgueres artesanais e porções',
    deliveryFee: 5,
    time: '30-40 min',
    products: [
      { id: 1, name: '🍔 Hambúrguer Artesanal', price: 28 },
      { id: 2, name: '🍔 X-Bacon', price: 24 },
      { id: 3, name: '🍟 Batata Frita', price: 12 },
      { id: 4, name: '🥤 Refrigerante Lata', price: 8 },
    ],
  },
  {
    id: 2,
    name: '🍕 Pizza Express',
    category: 'Pizzaria',
    description: 'Pizzas quentinhas direto do forno',
    deliveryFee: 6,
    time: '40-50 min',
    products: [
      { id: 5, name: '🍕 Pizza Calabresa', price: 35 },
      { id: 6, name: '🍕 Pizza Mussarela', price: 32 },
      { id: 7, name: '🍕 Pizza Portuguesa', price: 38 },
      { id: 8, name: '🥤 Refrigerante 2L', price: 12 },
    ],
  },
  {
    id: 3,
    name: '🍰 Doce Mania',
    category: 'Sobremesas',
    description: 'Doces, bolos e sobremesas',
    deliveryFee: 4,
    time: '20-30 min',
    products: [
      { id: 9, name: '🍰 Bolo de Chocolate', price: 15 },
      { id: 10, name: '🧁 Cupcake', price: 9 },
      { id: 11, name: '🍮 Pudim', price: 10 },
      { id: 12, name: '🍫 Brownie', price: 12 },
    ],
  },
  {
    id: 4,
    name: '🍣 Sushi Prime',
    category: 'Japonesa',
    description: 'Comida japonesa e combos',
    deliveryFee: 8,
    time: '45-60 min',
    products: [
      { id: 13, name: '🍣 Combo 20 Peças', price: 42 },
      { id: 14, name: '🍱 Yakisoba', price: 30 },
      { id: 15, name: '🥢 Temaki Salmão', price: 22 },
      { id: 16, name: '🥤 Suco Natural', price: 9 },
    ],
  },
];

export default function HomeScreen() {
  const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const selectedStore = stores.find((store) => store.id === selectedStoreId);

  function selectStore(id: number) {
    setSelectedStoreId(id);
    setQuantities({});
  }

  function increaseQuantity(id: number) {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  }

  function decreaseQuantity(id: number) {
    setQuantities((prev) => {
      const currentQuantity = prev[id] || 0;

      if (currentQuantity <= 1) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return {
        ...prev,
        [id]: currentQuantity - 1,
      };
    });
  }

  const selectedItems = selectedStore
    ? selectedStore.products
        .filter((product) => quantities[product.id] > 0)
        .map((product) => ({
          ...product,
          quantity: quantities[product.id],
        }))
    : [];

  const subtotal = selectedItems.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  const deliveryFee = selectedStore ? selectedStore.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  function handleOrder() {
    if (!selectedStore) {
      Alert.alert('Atenção', 'Selecione uma loja.');
      return;
    }

    if (selectedItems.length === 0) {
      Alert.alert('Atenção', 'Adicione pelo menos um produto.');
      return;
    }

    router.push({
      pathname: '/contacts',
      params: {
        store: selectedStore.name,
        total: total.toString(),
        items: selectedItems
          .map((product) => `${product.quantity}x ${product.name}`)
          .join(', '),
      },
    });
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>🍔 RotaFood</Text>
        <Text style={styles.subtitle}>Delivery rápido, simples e simulado</Text>

        {!selectedStore && (
          <>
            <Text style={styles.sectionTitle}>Lojas disponíveis</Text>

            {stores.map((store) => (
              <TouchableOpacity
                key={store.id}
                style={styles.storeCard}
                onPress={() => selectStore(store.id)}
              >
                <Text style={styles.storeName}>{store.name}</Text>
                <Text style={styles.category}>{store.category}</Text>
                <Text style={styles.description}>{store.description}</Text>

                <View style={styles.storeInfoBox}>
                  <Text style={styles.storeInfo}>🕒 {store.time}</Text>
                  <Text style={styles.storeInfo}>🛵 R$ {store.deliveryFee},00</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        {selectedStore && (
          <>
            <TouchableOpacity onPress={() => setSelectedStoreId(null)}>
              <Text style={styles.backText}>← Trocar loja</Text>
            </TouchableOpacity>

            <View style={styles.headerCard}>
              <Text style={styles.storeTitle}>{selectedStore.name}</Text>
              <Text style={styles.description}>{selectedStore.description}</Text>
              <Text style={styles.storeInfo}>
                🕒 {selectedStore.time} • 🛵 Taxa R$ {selectedStore.deliveryFee},00
              </Text>
            </View>

            <Text style={styles.sectionTitle}>Cardápio</Text>

            {selectedStore.products.map((product) => {
              const quantity = quantities[product.id] || 0;

              return (
                <View
                  key={product.id}
                  style={[
                    styles.productCard,
                    quantity > 0 && styles.cardSelected,
                  ]}
                >
                  <View style={styles.productInfo}>
                    <Text style={styles.product}>{product.name}</Text>
                    <Text style={styles.price}>R$ {product.price},00</Text>
                  </View>

                  <View style={styles.quantityBox}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => decreaseQuantity(product.id)}
                    >
                      <Text style={styles.quantityButtonText}>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantityText}>{quantity}</Text>

                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => increaseQuantity(product.id)}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}

            <View style={styles.totalBox}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Subtotal</Text>
                <Text style={styles.totalLabel}>R$ {subtotal},00</Text>
              </View>

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Taxa de entrega</Text>
                <Text style={styles.totalLabel}>R$ {deliveryFee},00</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalText}>Total</Text>
                <Text style={styles.totalValue}>R$ {total},00</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleOrder}>
              <Text style={styles.buttonText}>Fazer Pedido</Text>
            </TouchableOpacity>
          </>
        )}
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
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111827',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 14,
  },
  storeCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  storeName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  category: {
    color: '#F97316',
    fontWeight: 'bold',
    marginTop: 4,
  },
  description: {
    color: '#6B7280',
    marginTop: 5,
  },
  storeInfoBox: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  storeInfo: {
    color: '#6B7280',
    marginTop: 6,
    fontWeight: '600',
  },
  backText: {
    color: '#F97316',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  headerCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  storeTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#111827',
  },
  productCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardSelected: {
    borderColor: '#F97316',
    backgroundColor: '#FFEDD5',
  },
  productInfo: {
    flex: 1,
    paddingRight: 12,
  },
  product: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  price: {
    color: '#F97316',
    marginTop: 5,
    fontWeight: 'bold',
  },
  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    borderRadius: 20,
    padding: 4,
  },
  quantityButton: {
    backgroundColor: '#F97316',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  quantityText: {
    minWidth: 30,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
    color: '#111827',
  },
  totalBox: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  totalLabel: {
    color: '#6B7280',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#FED7AA',
    marginVertical: 6,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F97316',
  },
  button: {
    backgroundColor: '#F97316',
    padding: 17,
    borderRadius: 16,
    marginTop: 18,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
});