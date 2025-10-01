import AsyncStorage from '@react-native-async-storage/async-storage';
import { Obstacle } from '../types/index';

const STORAGE_KEY = '@obstacles_v1';

export async function loadObstacles(): Promise<Obstacle[]> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) as Obstacle[] : [];
  } catch (e) {
    console.warn('Erreur lecture storage', e);
    return [];
  }
}

export async function saveObstacles(list: Obstacle[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('Erreur sauvegarde storage', e);
  }
}
