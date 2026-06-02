// Função para inicializar o mapa com a localização da loja
function initMap() {
    const loja = { lat: -9.343987165140163, lng: -40.68256210182935 }; // Coordenadas da loja
  
    const map = new google.maps.Map(document.getElementById('map'), {
      zoom: 17,
      center: loja
    });
  
    const marker = new google.maps.Marker({
      position: loja,
      map: map,
      title: 'Nossa Loja'
    });
  }