import { View, Text, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import styles from './style';

const Splash = () => {
  const navigation = useNavigation();
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (progress === 100) {
        return navigation?.replace('app');
      }
      setProgress(prev => Math.min(prev + 10, 100));
    }, 100);

    return () => {
      clearInterval(intervalId);
    };
  });

  return (
    <View style={styles.container}>
      <Text>Splash</Text>
      <ActivityIndicator size={'large'} />
    </View>
  );
};

export default Splash;
