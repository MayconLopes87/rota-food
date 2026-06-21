export function createAlertMessage({ name, latitude, longitude }) { // Função que cria a mensagem de emergência

  const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`; // Monta o link da localização no Google Maps

  return `${name} enviou um alerta de emergência!

Preciso de ajuda urgente.
Minha localização:
${mapsLink}`; // Retorna a mensagem pronta para envio
}