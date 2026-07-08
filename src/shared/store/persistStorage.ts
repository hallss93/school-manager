import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage } from 'zustand/middleware';

/** Storage compartilhado para persistir stores Zustand no AsyncStorage. */
export const zustandStorage = createJSONStorage(() => AsyncStorage);
