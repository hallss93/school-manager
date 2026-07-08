import { type ReactNode, useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';

type FadeInViewProps = Readonly<{
  children: ReactNode;
  /** Atraso inicial em ms (útil para efeito escalonado em listas). */
  delay?: number;
  /** Deslocamento vertical inicial em px. */
  offsetY?: number;
  duration?: number;
}>;

export function FadeInView({
  children,
  delay = 0,
  offsetY = 12,
  duration = 260,
}: FadeInViewProps) {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });

    animation.start();

    return () => animation.stop();
  }, [progress, delay, duration]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [offsetY, 0],
  });

  return (
    <Animated.View
      style={{ flex: 1, opacity: progress, transform: [{ translateY }] }}
    >
      {children}
    </Animated.View>
  );
}
