import { useWindowDimensions } from 'react-native';

export type DeviceType = 'phone' | 'tablet' | 'desktop';

const TABLET_BREAKPOINT = 768;
const DESKTOP_BREAKPOINT = 1024;

export interface Responsive {
  width: number;
  height: number;
  deviceType: DeviceType;
  isPhone: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLandscape: boolean;
  /** Número de colunas sugerido para grids de listagem. */
  columns: number;
}

export function useResponsive(): Responsive {
  const { width, height } = useWindowDimensions();

  const isTablet = width >= TABLET_BREAKPOINT && width < DESKTOP_BREAKPOINT;
  const isDesktop = width >= DESKTOP_BREAKPOINT;
  const isPhone = !isTablet && !isDesktop;

  let deviceType: DeviceType = 'phone';
  let columns = 1;

  if (isDesktop) {
    deviceType = 'desktop';
    columns = 3;
  } else if (isTablet) {
    deviceType = 'tablet';
    columns = 2;
  }

  return {
    width,
    height,
    deviceType,
    isPhone,
    isTablet,
    isDesktop,
    isLandscape: width > height,
    columns,
  };
}
