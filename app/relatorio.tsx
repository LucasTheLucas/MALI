import React from "react";
// GARANTA QUE O TEXT VENHA DO REACT-NATIVE
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-gifted-charts";

const screenWidth = Dimensions.get("window").width;

export default function Relatorio() {
  const data = [
    { value: 10 }, { value: 20 }, { value: 15 }, { value: 30 },
    { value: 25 }, { value: 40 }, { value: 35 }, { value: 50 },
    { value: 45 }, { value: 60 }, { value: 55 }, { value: 70 },
    { value: 10 }, { value: 20 }, { value: 15 }, { value: 30 },
    { value: 25 }, { value: 40 }, { value: 35 }, { value: 50 },
    { value: 45 }, { value: 60 }, { value: 55 }, { value: 70 },
    { value: 10 }, { value: 20 }, { value: 15 }, { value: 30 },
    { value: 25 }, { value: 40 }, { value: 35 }, { value: 50 },
    { value: 45 }, { value: 60 }, { value: 55 }, { value: 70 },
    { value: 10 }, { value: 20 }, { value: 15 }, { value: 30 },
    { value: 25 }, { value: 40 }, { value: 35 }, { value: 50 },
    { value: 45 }, { value: 60 }, { value: 55 }, { value: 100 },
  ];

  return (
    <View style={styles.container}>
      {/* Para o ZOOM e o DESLIZAR funcionarem 100% sem erro de tipo, 
        usamos um ScrollView horizontal do próprio React Native em volta do gráfico.
      */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={true}
        style={styles.scrollView}
      >
        <LineChart
          data={data}
          // O width aqui precisa ser grande para "esticar" o gráfico e permitir o deslize
          width={screenWidth * 2} 
          spacing={80}
          initialSpacing={20}
          endSpacing={20}
          
          // Estilo
          areaChart
          curved
          color="#0ea849"
          startFillColor="#0ea849"
          startOpacity={0.4}
          endOpacity={0.1}
          
          // Interatividade (Pressione e arraste para ver valores)
          pointerConfig={{
            pointerStripColor: '#0ea849',
            activatePointersOnLongPress: true,
            pointerLabelComponent: (items: any) => (
              <View style={styles.tooltip}>
                <Text style={styles.tooltipText}>
                  {items[0]?.value}
                </Text>
              </View>
            ),
          }}
        />
      </ScrollView>
      
      <Text style={styles.hint}>Arraste para os lados para navegar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  scrollView: {
    maxHeight: 350, // Garante que o scroll horizontal não ocupe a tela toda
  },
  tooltip: {
    backgroundColor: '#333',
    padding: 8,
    borderRadius: 8,
    bottom: 30,
    left: -20,
  },
  tooltipText: {
    color: 'white',
    fontWeight: 'bold',
  },
  hint: {
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  }
});