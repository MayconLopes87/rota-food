import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

const deliverySteps = [
  '✅ Pedido realizado com sucesso',
  '🍳 Restaurante está preparando seu pedido',
  '🏍️ Motoboy chegou ao restaurante',
  '📦 Pedido retirado',
  '🛣️ Motoboy saiu para entrega',
  '🏠 Pedido entregue',
];

const restaurantLocation = {
  latitude: -21.3897,
  longitude: -42.6962,
};

const customerLocation = {
  latitude: -21.3849,
  longitude: -42.6898,
};

const fallbackRouteCoordinates = [restaurantLocation, customerLocation];

export default function DeliveryScreen() {
  const params = useLocalSearchParams();

  const store = params.store ? String(params.store) : 'Loja';
  const total = params.total ? String(params.total) : '0';
  const items = params.items ? String(params.items) : 'Itens não informados';
  const paymentMethod = params.paymentMethod
    ? String(params.paymentMethod)
    : 'Não informado';

  const [currentStep, setCurrentStep] = useState(0);
  const [driverIndex, setDriverIndex] = useState(0);
  const [routeCoordinates, setRouteCoordinates] = useState(
    fallbackRouteCoordinates
  );

  useEffect(() => {
    async function loadRoute() {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${restaurantLocation.longitude},${restaurantLocation.latitude};${customerLocation.longitude},${customerLocation.latitude}?overview=full&geometries=geojson`;

        const response = await fetch(url);
        const data = await response.json();

        console.log('ROTA OSRM:', data);

        if (data.routes && data.routes.length > 0) {
          const coordinates = data.routes[0].geometry.coordinates.map(
            (coord: number[]) => ({
              latitude: coord[1],
              longitude: coord[0],
            })
          );

          setRouteCoordinates(coordinates);
          setDriverIndex(0);
        }
      } catch (error) {
        console.log('Erro ao buscar rota:', error);
      }
    }

    loadRoute();
  }, []);

  useEffect(() => {
    const statusInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < deliverySteps.length - 1) {
          return prev + 1;
        }

        clearInterval(statusInterval);
        return prev;
      });
    }, 5000);

    return () => clearInterval(statusInterval);
  }, []);

  useEffect(() => {
    const routeInterval = setInterval(() => {
      setDriverIndex((prev) => {
        const step = Math.max(1, Math.floor(routeCoordinates.length / 6));
        const nextIndex = prev + step;

        if (nextIndex < routeCoordinates.length - 1) {
          return nextIndex;
        }

        clearInterval(routeInterval);
        return routeCoordinates.length - 1;
      });
    }, 5000);

    return () => clearInterval(routeInterval);
  }, [routeCoordinates]);

  const driverLocation =
    routeCoordinates[Math.min(driverIndex, routeCoordinates.length - 1)];

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={() => router.push('/')}>
          <Text style={styles.back}>← Voltar para início</Text>
        </TouchableOpacity>

        <Text style={styles.title}>🏍️ Acompanhar Entrega</Text>
        <Text style={styles.subtitle}>Rota real calculada por API OSRM</Text>

        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>📦 Dados do Pedido</Text>
          <Text style={styles.orderInfo}>🏪 {store}</Text>
          <Text style={styles.orderInfo}>🍽️ {items}</Text>
          <Text style={styles.orderInfo}>💳 {paymentMethod}</Text>
          <Text style={styles.orderInfo}>💰 R$ {total},00</Text>
        </View>

        <View style={styles.mapCard}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: -21.3873,
              longitude: -42.693,
              latitudeDelta: 0.015,
              longitudeDelta: 0.015,
            }}
          >
            <Polyline
              coordinates={routeCoordinates}
              strokeWidth={5}
              strokeColor="#F97316"
            />

            <Marker coordinate={restaurantLocation} title="Restaurante">
              <Text style={styles.marker}>🏪</Text>
            </Marker>

            <Marker coordinate={customerLocation} title="Cliente">
              <Text style={styles.marker}>🏠</Text>
            </Marker>

            <Marker coordinate={driverLocation} title="Motoboy">
              <Text style={styles.marker}>🏍️</Text>
            </Marker>
          </MapView>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusTitle}>Status atual</Text>
          <Text style={styles.currentStatus}>{deliverySteps[currentStep]}</Text>
        </View>

        <View style={styles.timeline}>
          {deliverySteps.map((step, index) => (
            <Text
              key={index}
              style={[
                styles.timelineItem,
                index <= currentStep && styles.timelineActive,
              ]}
            >
              {index <= currentStep ? step : '○ ' + step.replace(/^.{2}/, '')}
            </Text>
          ))}
        </View>

        {currentStep === 5 ? (
          <TouchableOpacity
            style={styles.finishButton}
            onPress={() => router.push('/delivered')}
          >
            <Text style={styles.finishButtonText}>🎉 Finalizar Pedido</Text>
          </TouchableOpacity>
        ) : null}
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
  back: {
    color: '#F97316',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 22,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 15,
    marginBottom: 18,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  orderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#111827',
  },
  orderInfo: {
    fontSize: 15,
    marginBottom: 6,
    color: '#374151',
    fontWeight: '600',
  },
  mapCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    height: 280,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  marker: {
    fontSize: 28,
  },
  statusBox: {
    backgroundColor: '#FFEDD5',
    padding: 16,
    borderRadius: 16,
    marginBottom: 18,
  },
  statusTitle: {
    color: '#9A3412',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 6,
  },
  currentStatus: {
    color: '#7C2D12',
    fontSize: 18,
    fontWeight: 'bold',
  },
  timeline: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  timelineItem: {
    color: '#999',
    marginBottom: 10,
    fontSize: 15,
  },
  timelineActive: {
    color: '#111827',
    fontWeight: 'bold',
  },
  finishButton: {
    backgroundColor: '#22C55E',
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
  },
  finishButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});