export async function getAddressFromCoordinates(latitude, longitude) { // Função que converte coordenadas em endereço
  try {

    const response = await fetch( // Faz uma requisição para a API do OpenStreetMap
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
      {
        headers: {
          'User-Agent': 'HelpNowApp/1.0', // Identifica o aplicativo para a API
        },
      }
    );

    const data = await response.json(); // Converte a resposta para JSON

    return data.display_name || 'Endereço não encontrado'; // Retorna o endereço encontrado

  } catch (error) {
    console.log('Erro ao buscar endereço:', error); // Mostra erro no console

    return 'Endereço não encontrado'; // Retorna mensagem padrão em caso de erro
  }
}