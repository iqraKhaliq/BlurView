import React, { useMemo } from 'react';

import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { appColors } from '../../theme';
import TextWrapper from '../wrappers/text-wrapper';

interface AppHeaderProps {
  title: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onLeftPress?: () => void;
  onRightPress?: () => void;
}

const AppHeader = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
}: AppHeaderProps) => {
  const insets = useSafeAreaInsets();

  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={containerStyle(insets.top)}>
      {leftIcon ? (
        <Pressable style={styles.buttonStyle} onPress={() => onLeftPress?.()}>
          {leftIcon}
        </Pressable>
      ) : (
        <View />
      )}
      <TextWrapper text={title} textStyle={styles.textStyle} />
      {rightIcon ? (
        <Pressable style={styles.buttonStyle} onPress={() => onRightPress?.()}>
          {rightIcon}
        </Pressable>
      ) : (
        <View />
      )}
    </View>
  );
};

export default AppHeader;

export const containerStyle = (topInset: number): ViewStyle => ({
  alignItems: 'center',
  backgroundColor: appColors.background,
  paddingTop: topInset ? 3 : 12,
  paddingBottom: 8,
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  paddingHorizontal: 16,
});

const createStyles = () =>
  StyleSheet.create({
    textStyle: {
      color: appColors.white,
      fontSize: 22,
      maxWidth: '70%',
      textAlign: 'center',
      fontWeight: '600',
    },
    buttonStyle: {
      backgroundColor: appColors.black0003,
      borderRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
      height: 32,
      width: 32,
    },
  });
