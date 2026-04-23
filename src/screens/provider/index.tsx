import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, EmptyView, ShiftCard } from '../../components';
import { dummyData } from '../../constants';
import { keyExtractor } from '../../helpers';
import styles from './styles';

interface renderItemProps {
  item: { id: number; title: string };
  index: number;
}
const Provider = () => {
  const navigation = useNavigation();

  const renderShiftItem = ({ item, index }: renderItemProps) => {
    const hidden = index > 3;
    return (
      <ShiftCard
        item={item}
        isHidden={hidden}
        onPress={() => {
          navigation.navigate('provider_details');
        }}
      />
    );
  };
  return (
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
  );
};

export default Provider;
