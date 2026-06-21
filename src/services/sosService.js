export async function sendSOSAlert({ to, name, latitude, longitude, address }) { // Função responsável por enviar o alerta SOS ao backend
  try {

    const response = await fetch('http://192.168.18.30:3000/send-sos', { // Faz requisição para o servidor backend
      method: 'POST', // Tipo da requisição
      headers: {
        'Content-Type': 'application/json', // Informa que está enviando JSON
      },
      body: JSON.stringify({ // Converte os dados para JSON
        to,
        name,
        latitude,
        longitude,
        address,
      }),
    });

    const data = await response.json(); // Converte a resposta recebida para JSON

    if (!response.ok) { // Verifica se ocorreu algum erro na requisição
      throw new Error(data.error || 'Erro ao enviar SOS');
    }

    return data; // Retorna a resposta do backend

  } catch (error) {
    console.log('Erro no sendSOSAlert:', error); // Mostra erro no console

    if (error.message === 'Network request failed') { // Verifica erro de conexão
      throw new Error(
        'Não foi possível conectar ao backend. Verifique o IP, a porta 3000 e se o servidor está rodando.'
      );
    }

    throw error; // Repassa o erro para quem chamou a função
  }
}