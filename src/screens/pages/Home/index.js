import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      {/* LOGO */}
      <Image 
        source={require("../../../../assets/nexora_technologies_logo.jpg")} 
        style={styles.logo}
      />

      {/* Textos */}
      <Text style={styles.titulo}>Loja NEXORA</Text>
      <Text style={styles.descricao}>
        Bem-vindo à nossa loja de tecnologia!
      </Text>

      {/* Botões */}
      <TouchableOpacity 
        style={styles.botao}
        onPress={() => navigation.navigate('Produtos')}
      >
        <Text style={styles.textoBotao}>Ver Produtos</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.botao}
        onPress={() => navigation.navigate('Contato')}
      >
        <Text style={styles.textoBotao}>Contato</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f8f7'
  },
  logo: {
    width: '100%',
    height: 150,
    resizeMode: 'contain',
    marginBottom: 40,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  descricao: {
    textAlign: 'center',
    marginBottom: 25,
    fontSize: 14,
    color: '#555',
  },
  botao: {
    backgroundColor: '#436e8c',
    padding: 12,
    marginTop: 10,
    borderRadius: 8,
    width: 220,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});