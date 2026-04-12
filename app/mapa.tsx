import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

type Coordinate = {
  latitude: number;
  longitude: number;
};

export default function Mapa() {
  const URL = 'https://malibackend-production.up.railway.app';
  const [location, setLocation] = useState<Coordinate | null>(null);
  const [route, setRoute] = useState<Coordinate[]>([]);
  const [lixeirasBanco, setLixeirasBanco] = useState<any[]>([]);
  const ICON_VERDE = require('../assets/images/lverde.png');
  const ICON_AMARELO = require('../assets/images/lamarelo.png');
  const ICON_VERMELHO = require('../assets/images/lvermelho.png');
  const ICON_LIXEIRO = require('../assets/images/caminhao.png');


  const points = lixeirasBanco.map((lixeira, index) => ({
    id: lixeira.id || index,
    title: lixeira.referencia + " - " + lixeira.porcentagem + "%",
    latitude: Number(lixeira.coordenadax),
    longitude: Number(lixeira.coordenaday),
    porcentagem: Number(lixeira.porcentagem)
  }));

  useEffect(() => {
  loadInitialData();

  const interval = setInterval(() => {
    console.log("Recarregando dados das lixeiras...");
    loadInitialData();
  }, 10000);

  return () => clearInterval(interval);
}, []);

  async function loadInitialData() {
    const userLocation = await loadLocation();
    
    if (userLocation) {
      fetchLixeiras(userLocation);
    }
  }

  async function loadLocation() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;

    const currentLocation = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Low
    });

    setLocation(currentLocation.coords);
    return currentLocation.coords;
  }

  function getDistance(coord1: Coordinate, coord2: Coordinate) {
    const disLat = Math.abs(coord1.latitude - coord2.latitude);
    const disLon = Math.abs(coord1.longitude - coord2.longitude);
    return Math.sqrt(Math.pow(disLat, 2) + Math.pow(disLon, 2));
  }

  async function fetchLixeiras(userCoords: Coordinate) {
  try {
    const response = await fetch(URL + '/lixeirasmapa');
    const dados = await response.json();

    if (JSON.stringify(dados) !== JSON.stringify(lixeirasBanco)) {
      setLixeirasBanco(dados);

      const lixeirasVermelhas = dados.filter((l: any) => Number(l.porcentagem) > 70);

      if (lixeirasVermelhas.length > 0) {
        let maisProxima = lixeirasVermelhas[0];
        let menorDistancia = getDistance(userCoords, {
          latitude: Number(maisProxima.coordenadax),
          longitude: Number(maisProxima.coordenaday)
        });

        lixeirasVermelhas.forEach((lixeira: any) => {
          const dist = getDistance(userCoords, {
            latitude: Number(lixeira.coordenadax),
            longitude: Number(lixeira.coordenaday)
          });
          
          if (dist < menorDistancia) {
            menorDistancia = dist;
            maisProxima = lixeira;
          }
        });

        const destino = {
          latitude: Number(maisProxima.coordenadax),
          longitude: Number(maisProxima.coordenaday)
        };
        getRoute(userCoords, destino);
      } else {
        setRoute([]);
      }
    }
  } catch (e) {
    console.log("Erro ao buscar lixeiras:", e);
  }
}

  async function getRoute(start: Coordinate, end: Coordinate) {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.longitude},${start.latitude};${end.longitude},${end.latitude}?overview=full&geometries=geojson`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      const coords = data.routes[0].geometry.coordinates.map((coord: number[]) => ({
        latitude: coord[1],
        longitude: coord[0]
      }));
      setRoute(coords);
    } catch (e) {
      console.log("Erro na rota:", e);
    }
  }

  if (!location) return null;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        customMapStyle={mapStyle}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {points.map(point => {
  // Lógica de decisão da imagem baseada no valor numérico
  let imagemLixeira;
  const valor = Number(point.porcentagem);

  if (valor <= 40) {
    imagemLixeira = ICON_VERDE;
  } else if (valor <= 70) {
    imagemLixeira = ICON_AMARELO;
  } else {
    imagemLixeira = ICON_VERMELHO;
  }

  return (
    <Marker
      key={point.id}
      coordinate={{ latitude: point.latitude, longitude: point.longitude }}
      title={point.title}
      image={imagemLixeira} // Renderiza a imagem correta
    />
  );
})}

        <Marker coordinate={location} title="Você" image={ICON_LIXEIRO}></Marker>

        {route.length > 0 && (
          <Polyline coordinates={route} strokeWidth={5} strokeColor="#1a4bd3" />
        )}
      </MapView>

      <View style={styles.header}>
        <Text style={styles.title}>Mapa de Lixeiras</Text>
        <Text style={styles.subtitle}>Encontre pontos de descarte</Text>
      </View>
    </View>
  );
}

const mapStyle = [
  {
    featureType: "poi",
    stylers: [{ visibility: "off" }]
  }
];

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },

  marker: {
    width: 35,
    height: 35,
  },

  header: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
  }
});