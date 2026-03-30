import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, Alert, Image, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function Produtos() {

  const [qtd, setQtd] = useState({
    p1: 1,
    p2: 1,
    p3: 1,
    p4: 1,
    p5: 1,
  });

  function alterarQtd(produto, valor) {
    setQtd({
      ...qtd,
      [produto]: qtd[produto] + valor > 0 ? qtd[produto] + valor : 1
    });
  }

  function comprar() {
    Alert.alert("Produto adicionado ao carrinho");
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        {/* PRODUTO 1 */}
        <View style={styles.card}>
          <Image source={require('../../../../assets/produto1.png')} style={styles.img}/>
          <Text style={styles.nome}>Fone</Text>
          <Text>R$100 | PIX R$90</Text>

          <View style={styles.qtdBox}>
            <TouchableOpacity onPress={() => alterarQtd('p1', -1)} style={styles.btnQtd}><Text>-</Text></TouchableOpacity>
            <Text>{qtd.p1}</Text>
            <TouchableOpacity onPress={() => alterarQtd('p1', 1)} style={styles.btnQtd}><Text>+</Text></TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.botao} onPress={comprar}>
            <Text style={styles.botaoTexto}>Comprar</Text>
          </TouchableOpacity>
        </View>

        {/* PRODUTO 2 */}
        <View style={styles.card}>
          <Image source={require('../../../../assets/produto2.png')} style={styles.img}/>
          <Text style={styles.nome}>Relógio</Text>
          <Text>R$200 | PIX R$180</Text>

          <View style={styles.qtdBox}>
            <TouchableOpacity onPress={() => alterarQtd('p2', -1)} style={styles.btnQtd}><Text>-</Text></TouchableOpacity>
            <Text>{qtd.p2}</Text>
            <TouchableOpacity onPress={() => alterarQtd('p2', 1)} style={styles.btnQtd}><Text>+</Text></TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.botao} onPress={comprar}>
            <Text style={styles.botaoTexto}>Comprar</Text>
          </TouchableOpacity>
        </View>

        {/* PRODUTO 3 */}
        <View style={styles.card}>
          <Image source={require('../../../../assets/produto3.png')} style={styles.img}/>
          <Text style={styles.nome}>Caixa de Som</Text>
          <Text>R$300 | PIX R$270</Text>

          <View style={styles.qtdBox}>
            <TouchableOpacity onPress={() => alterarQtd('p3', -1)} style={styles.btnQtd}><Text>-</Text></TouchableOpacity>
            <Text>{qtd.p3}</Text>
            <TouchableOpacity onPress={() => alterarQtd('p3', 1)} style={styles.btnQtd}><Text>+</Text></TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.botao} onPress={comprar}>
            <Text style={styles.botaoTexto}>Comprar</Text>
          </TouchableOpacity>
        </View>

        {/* PRODUTO 4 */}
        <View style={styles.card}>
          <Image source={require('../../../../assets/produto4.png')} style={styles.img}/>
          <Text style={styles.nome}>Notebook</Text>
          <Text>R$400 | PIX R$360</Text>

          <View style={styles.qtdBox}>
            <TouchableOpacity onPress={() => alterarQtd('p4', -1)} style={styles.btnQtd}><Text>-</Text></TouchableOpacity>
            <Text>{qtd.p4}</Text>
            <TouchableOpacity onPress={() => alterarQtd('p4', 1)} style={styles.btnQtd}><Text>+</Text></TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.botao} onPress={comprar}>
            <Text style={styles.botaoTexto}>Comprar</Text>
          </TouchableOpacity>
        </View>

        {/* PRODUTO 5 */}
        <View style={styles.card}>
          <Image source={require('../../../../assets/produto5.png')} style={styles.img}/>
          <Text style={styles.nome}>Console</Text>
          <Text>R$500 | PIX R$450</Text>

          <View style={styles.qtdBox}>
            <TouchableOpacity onPress={() => alterarQtd('p5', -1)} style={styles.btnQtd}><Text>-</Text></TouchableOpacity>
            <Text>{qtd.p5}</Text>
            <TouchableOpacity onPress={() => alterarQtd('p5', 1)} style={styles.btnQtd}><Text>+</Text></TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.botao} onPress={comprar}>
            <Text style={styles.botaoTexto}>Comprar</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  img: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  qtdBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    gap: 10,
  },
  btnQtd: {
    backgroundColor: '#ddd',
    padding: 8,
    borderRadius: 5,
  },
  botao: {
    backgroundColor: '#436e8c',
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  }
});