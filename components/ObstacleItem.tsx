import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Obstacle } from '../types/index';

interface Props {
  item: Obstacle;
  onDelete: (item: Obstacle) => void;
  onOpenMap: (item: Obstacle) => void;
}

export default function ObstacleItem({ item, onDelete, onOpenMap }: Props) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        {!!item.description && <Text style={styles.cardDesc}>{item.description}</Text>}
        {(item.latitude != null && item.longitude != null) && (
          <Text style={styles.coords}>{item.latitude}, {item.longitude}</Text>
        )}
        <View style={styles.row}>
          {(item.latitude != null && item.longitude != null) && (
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => onOpenMap(item)}>
              <Text style={styles.secondaryBtnText}>Voir sur carte</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.dangerBtn} onPress={() => onDelete(item)}>
            <Text style={styles.dangerBtnText}>Supprimer</Text>
          </TouchableOpacity>
        </View>
      </View>
      {item.photoUri ? (
        <Image source={{ uri: item.photoUri }} style={styles.thumbnail} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    gap: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 10,
  },
  cardTitle: { fontSize: 18, fontWeight: '700' },
  cardDesc: { color: '#444', marginTop: 4 },
  coords: { marginTop: 6, fontSize: 12, color: '#666' },
  thumbnail: { width: 84, height: 84, borderRadius: 8, backgroundColor: '#eee' },
  row: { flexDirection: 'row', marginTop: 8, gap: 8 },
  secondaryBtn: { backgroundColor: '#E8EEF9', borderRadius: 10, padding: 8 },
  secondaryBtnText: { color: '#1F4ED8', fontWeight: '700' },
  dangerBtn: { backgroundColor: '#FEE2E2', borderRadius: 10, padding: 8 },
  dangerBtnText: { color: '#B91C1C', fontWeight: '700' },
});
