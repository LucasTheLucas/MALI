import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Menu() {
  return (
    <View style={styles.container}>
        <View>
            <View style={styles.card}><Text>AAAAAAA</Text></View>
        </View>
        <TouchableOpacity style={styles.mapa} onPress={() => router.push("/mapa")}>
            <Text style={styles.texto}>
                Mapa
            </Text>
            <Image>

            </Image>
        </TouchableOpacity>
        <TouchableOpacity style={styles.relatorio} onPress={() => router.push("/relatorio")}>
            <Text style={styles.texto}>
                Relatórios
            </Text>
            <Image>

            </Image>
        </TouchableOpacity>
        <TouchableOpacity style={styles.configuracoes}>
            <Text style={styles.texto}>
                Configurações
            </Text>
            <Image>

            </Image>
        </TouchableOpacity>
        <TouchableOpacity style={styles.usuarios}>
            <Text style={styles.texto}>
                Usuários
            </Text>
            <Image>

            </Image>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    mapa:
    {
        backgroundColor: "#bb2121",
        width:150,
        height:150,
        borderRadius:10,
        justifyContent:"center"
    },

    relatorio:
    {
        backgroundColor: "#2157bb",
        width:150,
        height:150,
        borderRadius:10,
        justifyContent:"center"
    },

    configuracoes:
    {
        backgroundColor: "#818386",
        width:150,
        height:150,
        borderRadius:10,
        justifyContent:"center"
    },

    usuarios:
    {
        backgroundColor: "#40c75d",
        width:150,
        height:150,
        borderRadius:10,
        justifyContent:"center"
    },

    texto:
    {
        color:"white",
        alignItems:"center",
        textAlign:"center",
        fontWeight:"bold"
    },
    
    container:
    {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 15,
        marginTop: 30
    },

    card: {
    width: "47%", // Garante dois cards por linha com gap
    aspectRatio: 1, // Faz o card ser sempre um quadrado perfeito
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
});