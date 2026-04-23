import React from 'react';
import { Image, ImageProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { appIcons } from '../../assets';
import { AppHeader } from '../../components';
import styles from './styles';
import { useNavigation } from '@react-navigation/native';

const renderIcon = (icon: ImageProps, style: ReturnType<typeof Object>) => {
  return <Image source={icon} style={style.iconStyle} />;
};

const ProviderDetails = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Provider Details'}
        leftIcon={renderIcon(appIcons.arrow, styles)}
        onLeftPress={() => {
          navigation.goBack();
        }}
      />
    </SafeAreaView>
  );
};

export default ProviderDetails;
