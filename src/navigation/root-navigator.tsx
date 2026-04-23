import React from 'react';

import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Provider, ProviderDetails } from '../screens';
import { RootStackParamList } from '../constants';
import { appColors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const MyTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: appColors.background,
      primary: appColors.primary,
    },
  };
  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="provider"
      >
        <Stack.Screen name="provider" component={Provider} />
        <Stack.Screen name="provider_details" component={ProviderDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
