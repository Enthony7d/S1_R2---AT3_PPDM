// Importa o container principal de navegação do React Navigation
import { NavigationContainer } from '@react-navigation/native';

// Importa o criador de navegação do tipo Stack (pilha de telas)
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Cria uma instância do Stack Navigator
const Stack = createNativeStackNavigator();

// Importa as telas da aplicação
import Home from "./src/screens/pages/Home";
import Produtos from "./src/screens/pages/Produtos";
import Contato from "./src/screens/pages/Contato";

// Componente principal do app
export default function App() {
  return (
    // NavigationContainer é responsável por gerenciar toda a navegação do app
    <NavigationContainer>

      {/* Stack.Navigator define a estrutura de navegação em pilha */}
      <Stack.Navigator>

        {/* Tela Home */}
        <Stack.Screen
          name='Home' // Nome da rota
          component={Home} // Componente que será renderizado
          options={{ title: 'Página inicial' }} // Título exibido no topo
        />

        {/* Tela Produtos */}
        <Stack.Screen
          name='Produtos'
          component={Produtos}
          options={{ title: 'Produtos' }}
        />

        {/* Tela Contato */}
        <Stack.Screen
          name='Contato'
          component={Contato}
          options={{ title: 'Contato' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}