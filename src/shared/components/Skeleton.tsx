import { useEffect, useState } from 'react';
import { Animated, type DimensionValue, Easing } from 'react-native';

import { colors } from '@/shared/theme';

type SkeletonProps = Readonly<{
  width?: DimensionValue;
  height?: DimensionValue;
  borderRadius?: number;
}>;

export function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = 8,
}: SkeletonProps) {
  const [opacity] = useState(() => new Animated.Value(0.4));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: colors.border,
        opacity,
      }}
    />
  );
}
