import React from 'react';

import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from '../constants';
import { appColors } from '../theme';
import { AppNavigator } from './app-navigator';
import { Splash } from '../screens';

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
        initialRouteName="splash"
      >
        <Stack.Screen name="splash" component={Splash} />
        <Stack.Screen name="app" component={AppNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
