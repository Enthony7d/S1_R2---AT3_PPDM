import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <FontAwesome name="shopping-cart" size={50} color="purple" />

      <Text style={styles.titulo}>Loja Tech</Text>
      <Text style={styles.descricao}>
        Bem-vindo à nossa loja de tecnologia!
      </Text>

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
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  descricao: {
    textAlign: 'center',
    marginBottom: 20,
  },
  botao: {
    backgroundColor: 'purple',
    padding: 10,
    marginTop: 10,
    borderRadius: 5,
  },
  textoBotao: {
    color: '#fff',
  }
});