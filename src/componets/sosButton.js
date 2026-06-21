const handleSOS = async () => { // Função responsável por enviar o alerta SOS

  const location = await getCurrentLocation(); // Obtém a localização atual do usuário

  if (!location) { // Verifica se a localização foi encontrada
    alert('Erro ao pegar localização'); // Exibe mensagem de erro
    return; // Interrompe a execução da função
  }

  await sendSOSAlert({ // Envia o alerta SOS
    to: '+5532998386574', // Número que receberá o alerta
    name: 'Maycon', // Nome da pessoa que pediu socorro
    latitude: location.latitude, // Latitude atual
    longitude: location.longitude, // Longitude atual
  });

  alert('SOS enviado!'); // Informa que o alerta foi enviado
};