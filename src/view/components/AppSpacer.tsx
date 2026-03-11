import React from 'react';
import { View, ViewStyle } from 'react-native';

type SpacerSize = 'small' | 'medium' | 'large' | 'xLarge';

type AppSpacerProps = {
  size?: SpacerSize;
  height?: number;
  width?: number;
  isHorizontal?: boolean;
};

const sizeMap: Record<SpacerSize, number> = {
  small: 4,
  medium: 8,
  large: 16,
  xLarge: 22,
};

const AppSpacer = ({
  size = 'medium',
  height,
  width,
  isHorizontal = false,
}: AppSpacerProps) => {
  const defaultSize = sizeMap[size];

  const style: ViewStyle = {
    height: isHorizontal ? 0 : height ?? defaultSize,
    width: isHorizontal ? width ?? defaultSize : 0,
  };

  return <View style={style} />;
};

export default AppSpacer;
