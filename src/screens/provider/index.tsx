import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, EmptyView, ShiftCard } from '../../components';
import { dummyData } from '../../constants';
import { keyExtractor } from '../../helpers';
import styles from './styles';
import { ImageBackground } from 'react-native';
import { appImages } from '../../assets';

interface renderItemProps {
  item: { id: number; title: string };
  index?: number;
}
const Provider = () => {
  const navigation = useNavigation();

  const renderShiftItem = ({ item }: renderItemProps) => {
    return (
      <ShiftCard
        item={item}
        onPress={() => {
          navigation.navigate('provider_details');
        }}
      />
    );
  };
  return (
    <ImageBackground
      source={appImages.background}
      style={styles.backgroundStyle}
    >
      <SafeAreaView style={styles.container}>
        <AppHeader title="Provider" />
        <FlashList
          bounces={false}
          data={dummyData ?? []}
          keyExtractor={keyExtractor}
          renderItem={renderShiftItem}
          style={styles.flashlistStyle}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<EmptyView title={'No shifts available'} />}
        />
      </SafeAreaView>
    </ImageBackground>
  );
};

export default Provider;
