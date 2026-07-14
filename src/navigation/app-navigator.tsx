import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider, ProviderDetails } from '../screens';
import { AppStackParamList } from '../constants';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={'provider'}
    >
      <Stack.Screen name="provider" component={Provider} />
      <Stack.Screen name="provider_details" component={ProviderDetails} />
    </Stack.Navigator>
  );
}
