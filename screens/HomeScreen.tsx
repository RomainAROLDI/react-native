import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import FileSystemImport from 'expo-file-system';
import React, { useCallback, useState } from 'react';
import { Alert, Button, FlatList, ScrollView, StyleSheet, Text } from 'react-native';

import { RootStackParamList } from '../App';
import Contact from '../components/Contact';
import ObstacleItem from '../components/ObstacleItem';
import { ContactType, Obstacle } from '../types/index';
import { openInMaps } from '../utils/map';
import { loadObstacles, saveObstacles } from '../utils/storage';

const FileSystem = FileSystemImport as typeof FileSystemImport & {
  documentDirectory: string;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Accueil'>;

const CONTACTS: ContactType[] = [
  { name: "Chef d'escorte", phone: '+33123456789' },
  { name: 'Convoi pilote 1', phone: '+33611223344' },
  { name: 'Police locale', phone: '17' },
  { name: 'Mairie', phone: '+33102030405' },
  { name: 'Gare / SNCF', phone: '+33800123456' },
];

export default function HomeScreen({ navigation }: Props) {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const list = await loadObstacles();
        setObstacles(list);
      })();
    }, [])
  );

  React.useEffect(() => {
    navigation.setOptions({
      title: 'Accueil',
      headerRight: () => <Button title="Ajouter" onPress={() => navigation.navigate('Ajouter')} />,
    });
  }, [navigation]);

  const deleteObstacle = async (item: Obstacle) => {
    Alert.alert('Supprimer', `Supprimer « ${item.title} » ?`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            if (item.photoUri && item.photoUri.startsWith(FileSystem.documentDirectory)) {
              await FileSystem.deleteAsync(item.photoUri, { idempotent: true });
            }
          } catch {}
          const next = obstacles.filter((o) => o.id !== item.id);
          setObstacles(next);
          await saveObstacles(next);
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.h1}>Obstacles à venir</Text>
      {obstacles.length === 0 ? (
        <Text style={styles.empty}>Aucun obstacle. Appuyez sur « Ajouter ».</Text>
      ) : (
        <FlatList
          data={obstacles}
          renderItem={({ item }) => (
            <ObstacleItem item={item} onDelete={deleteObstacle} onOpenMap={openInMaps} />
          )}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      )}

      <Text style={styles.h1}>Contacts utiles</Text>
      {CONTACTS.map((c) => (
        <Contact item={c} key={c.name} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F7F7F7' },
  h1: { fontSize: 22, fontWeight: '700', marginVertical: 12 },
  empty: { color: '#666', marginVertical: 8 },
});
