import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from './pages/SplashScreen';
import Portal from './pages/Portal';
import Painel from './pages/Painel';
import NetworkError from './pages/NetworkError';

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="Portal" component={Portal} />
        <Stack.Screen name="Painel" component={Painel} />
        <Stack.Screen name="NetworkError" component={NetworkError} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}