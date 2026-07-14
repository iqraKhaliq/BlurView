import React, { useMemo } from 'react';

import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import BlurView from '@sbaiahmed1/react-native-blur';
import dayjs from 'dayjs';
import dayjsLocaleEnUS from 'dayjs/locale/en';

import TextWrapper from '../wrappers/text-wrapper';
import { appIcons, appImages } from '../../assets';
import { appColors } from '../../theme';

const advancedFormat = require('dayjs/plugin/advancedFormat');

dayjs.locale(dayjsLocaleEnUS);
dayjs.extend(advancedFormat);

interface ShiftCardProps {
  onPress?: () => void;
  item: { id: number; title: string };
  isHidden?: boolean;
}

const ShiftCard = ({ onPress, item, isHidden = false }: ShiftCardProps) => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <Pressable style={styles.container} onPress={() => onPress?.()}>
      <ImageBackground
        source={appImages.thumbnail_large}
        imageStyle={styles.imageStyle}
        style={styles.imageContainer}
      >
        <Image source={appIcons.filled_heart} style={styles.favIconStyle} />
      </ImageBackground>
      <View style={styles.middleContainer}>
        <TextWrapper
          text={item?.title ?? 'Michigan Urology Center'}
          textStyle={styles.titleStyle}
        />
        <View style={styles.ratingView}>
          <Image source={appIcons.filled_star} style={styles.starStyle} />
          <TextWrapper text={`5.0 (40)`} textStyle={styles.ratingText} />
        </View>
        <TextWrapper
          text={'Ann Arbor, MI (2.1 miles)'}
          textStyle={styles.textStyle}
        />
        <TextWrapper
          text={`${dayjs().format('MMM Do, hh:mm A')} - ${dayjs().format(
            'hh:mm A',
          )}`}
          textStyle={styles.textStyle}
        />
        <TextWrapper text={'IM, FM'} textStyle={styles.textStyle} />
      </View>
      <View style={styles.rightContainer}>
        <TextWrapper text={`$175/hr`} textStyle={styles.priceText} />
      </View>
      {isHidden && (
        <BlurView
          blurAmount={100}
          blurType={'extraDark'}
          // blurAmount={10}
          // blurType={'regular'}
          style={StyleSheet.absoluteFill}
        />
      )}
    </Pressable>
  );
};

export default ShiftCard;

const createStyles = () =>
  StyleSheet.create({
    container: {
      borderRadius: 12,
      padding: 12,
      backgroundColor: appColors.black0001,
      marginVertical: 4,
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      width: '100%',
      overflow: 'hidden',
    },
    imageStyle: {
      width: '100%',
      borderRadius: 9,
      height: '100%',
      backgroundColor: appColors.gray0001,
    },
    imageContainer: {
      width: '26%',
      borderRadius: 9,
      height: '100%',
    },
    middleContainer: {
      width: '54%',
    },
    rightContainer: {
      width: '15%',
      backgroundColor: appColors.black0002,
      paddingVertical: 3,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
    },
    starStyle: {
      height: 14,
      width: 14,
      resizeMode: 'contain',
      tintColor: appColors.babyPink,
      marginRight: 4,
      marginTop: 2,
    },
    ratingView: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    ratingText: {
      color: appColors.gray0002,
      fontSize: 12,
      fontWeight: '600',
    },
    titleStyle: {
      color: appColors.gray0002,
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 1,
    },
    textStyle: {
      color: appColors.gray0003,
      fontSize: 12,
      fontWeight: '400',
      marginTop: 1,
    },
    priceText: {
      color: appColors.gray0003,
      fontSize: 10,
      fontWeight: 'bold',
    },
    favIconStyle: {
      height: 26,
      width: 26,
      resizeMode: 'contain',
      top: 0,
      right: 2,
      position: 'absolute',
    },
    statusView: {
      position: 'absolute',
      backgroundColor: `${appColors.green}90`,
      height: '126%',
      minWidth: 30,
      borderTopLeftRadius: 12,
      borderBottomLeftRadius: 12,
    },
    statusText: {
      position: 'absolute',
      textAlign: 'center',
      //   fontSize: appSizes.s14,
      //   fontFamily: appFonts.OpenSans_Bold,
      color: appColors.black,
    },
    rotatedBox: {
      position: 'absolute',
      transform: [{ rotateZ: '-90deg' }],
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
    },
  });
