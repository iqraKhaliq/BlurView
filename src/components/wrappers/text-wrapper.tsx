import React, { useMemo } from 'react';

import {
  LayoutChangeEvent,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
} from 'react-native';

import { appColors } from '../../theme';

interface TextWrapperProps {
  text: string | number | undefined;
  textStyle?: StyleProp<TextStyle>;
  numberOfLines?: number;
  onPress?: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
  disabled?: boolean;
}

const TextWrapper = ({
  text,
  textStyle,
  numberOfLines,
  onPress,
  onLayout,
  disabled = true,
}: TextWrapperProps) => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <Text
      style={[styles.textStyle, textStyle]}
      numberOfLines={numberOfLines}
      allowFontScaling={false}
      onPress={() => onPress?.()}
      onLayout={onLayout}
      disabled={disabled}
    >
      {text}
    </Text>
  );
};

export default TextWrapper;

const createStyles = () =>
  StyleSheet.create({
    textStyle: {
      fontSize: 16,
      color: appColors.black,
      fontWeight: 'regular',
    },
  });
