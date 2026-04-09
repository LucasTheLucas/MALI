import { router } from "expo-router";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Image
        style = {styles.logo}
        source={require('../assets/logo.png')}
      >  
      </Image>
      <View style={styles.login}>
        <View style={styles.inputs}>
          <TextInput placeholder="Usuário" style={styles.inputTexto}></TextInput>
          <TextInput placeholder="Senha" style={styles.inputTexto}></TextInput>
        </View>

        <TouchableOpacity style={styles.botao} onPress={() => {router.push("/menu")}}>
          <Text style={styles.textoBotao}>Entrar</Text>
        </TouchableOpacity>
        <Text style={styles.esqueceu}>
          Esqueceu a senha? <TouchableOpacity><Text style={styles.clique}>Clique Aqui</Text></TouchableOpacity>
        </Text>
      </View>      
    </View>
  );
}

const styles = StyleSheet.create({

  container: 
  { 
    flex: 1,
    display: "flex",
    margin: 30
  },

  login:
  {
    display:"flex",
    gap: 30
  },

  inputs:
  {
    display:"flex",
    gap: 10
  },

  inputTexto:
  {
    backgroundColor: "#dadada",
    borderRadius: 10
  },

  botao:
  {
    backgroundColor: "#0ea849",
    borderRadius: 5,
    padding: 8,
    alignItems:"center"
  },

  textoBotao:
  {
    color: "white",
    fontWeight: "bold"
  },

  logo:
  {
    height:300,
    width:300,
    alignSelf:"center",
    margin:100
  },

  clique:
  {
    color:"#068f3b",
  },

  esqueceu:
  {
    alignSelf: "center"
  }
});