import { Linking } from 'react-native';
import { Obstacle } from '../types/index';

export function openInMaps(obstacle: Obstacle) {
  if (obstacle.latitude == null || obstacle.longitude == null) return;
  const url = `https://www.google.com/maps/search/?api=1&query=${obstacle.latitude},${obstacle.longitude}`;
  Linking.openURL(url);
}
