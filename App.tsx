import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddObstacleScreen from './screens/AddObstacleScreen';
import HomeScreen from './screens/HomeScreen';

export type RootStackParamList = {
  Accueil: undefined;
  Ajouter: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Accueil" component={HomeScreen} />
        <Stack.Screen name="Ajouter" component={AddObstacleScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
