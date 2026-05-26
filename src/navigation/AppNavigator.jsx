import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import FarmInfoScreen from '../screens/FarmInfoScreen';
import CalibrationTypeScreen from '../screens/CalibrationTypeScreen';
import ProductScreen from '../screens/ProductScreen';
import CalibrationInputsScreen from '../screens/CalibrationInputsScreen';
import ExpectedResultScreen from '../screens/ExpectedResultScreen';
import CollectionInputScreen from '../screens/CollectionInputScreen';
import FinalResultScreen from '../screens/FinalResultScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="FarmInfo" component={FarmInfoScreen} />
        <Stack.Screen name="CalibrationType" component={CalibrationTypeScreen} />
        <Stack.Screen name="Product" component={ProductScreen} />
        <Stack.Screen name="CalibrationInputs" component={CalibrationInputsScreen} />
        <Stack.Screen name="ExpectedResult" component={ExpectedResultScreen} />
        <Stack.Screen name="CollectionInput" component={CollectionInputScreen} />
        <Stack.Screen name="FinalResult" component={FinalResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
