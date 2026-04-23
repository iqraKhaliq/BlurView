import React from 'react';

import { Dimensions, DimensionValue, StyleSheet, View } from 'react-native';
import TextWrapper from '../wrappers/text-wrapper';

const containerHeight = Dimensions.get('screen').height;

interface EmptyViewProps {
  height?: DimensionValue;
  title: string;
}

const EmptyView = ({
  height = containerHeight / 1.7,
  title,
}: EmptyViewProps) => {
  return (
    <View style={[styles.viewStyle, { height }]}>
      <TextWrapper text={title} />
    </View>
  );
};

export default EmptyView;

const styles = StyleSheet.create({
  viewStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    flex: 1,
  },
});
