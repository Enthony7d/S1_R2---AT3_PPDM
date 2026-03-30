import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Contato() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <Text>Telefone: (19) 99999-9999</Text>
      <Text>WhatsApp: (19) 98888-8888</Text>
      <Text>Endereço: Rua senai, 341</Text>
      <Text>CNPJ: 00.000.000/0001-00</Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});