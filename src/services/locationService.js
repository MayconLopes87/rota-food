import * as Location from 'expo-location'; // Biblioteca para acessar o GPS do dispositivo

export async function getCurrentLocation() { // Função que obtém a localização atual
  try {
    console.log('Solicitando permissão de localização...'); // Mensagem para depuração

    const permission = await Location.requestForegroundPermissionsAsync(); // Solicita permissão para acessar localização
    console.log('Permissão:', permission);

    if (permission.status !== 'granted') { // Verifica se a permissão foi concedida
      console.log('Permissão negada');
      return null; // Retorna nulo caso o usuário negue a permissão
    }

    console.log('Buscando localização atual...');

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High, // Solicita localização com alta precisão
    });

    console.log('Localização obtida:', location);

    const { latitude, longitude } = location.coords; // Extrai latitude e longitude

    return { latitude, longitude }; // Retorna apenas as coordenadas necessárias

  } catch (error) {
    console.log('Erro ao pegar localização:', error); // Mostra erro no console
    return null; // Retorna nulo em caso de erro
  }
}