import { NativeStackScreenProps } from '@react-navigation/native-stack';
import FileSystemImport from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { RootStackParamList } from '../App';
import { Obstacle } from '../types/index';
import { loadObstacles, saveObstacles } from '../utils/storage';

const FileSystem = FileSystemImport as typeof FileSystemImport & {
  documentDirectory: string;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Ajouter'>;

export default function AddObstacleScreen({ navigation }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loadingPos, setLoadingPos] = useState(false);
  const [saving, setSaving] = useState(false);

  const useMyPosition = async () => {
    try {
      setLoadingPos(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission refusée', 'Autorisez la localisation pour utiliser cette fonction.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLatitude(String(pos.coords.latitude));
      setLongitude(String(pos.coords.longitude));
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de récupérer la position actuelle.');
      console.warn(e);
    } finally {
      setLoadingPos(false);
    }
  };

  const takePhoto = async () => {
    try {
      const camPerm = await ImagePicker.requestCameraPermissionsAsync();
      if (camPerm.status !== 'granted') {
        Alert.alert('Permission refusée', 'Autorisez la caméra pour prendre une photo.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.6,
      });
      if (!result.canceled) {
        const asset = result.assets[0];
        const fileName = `obstacle_${Date.now()}.jpg`;
        const dest = FileSystem.documentDirectory + fileName;
        await FileSystem.copyAsync({ from: asset.uri, to: dest });
        setPhotoUri(dest);
      }
    } catch (e) {
      Alert.alert('Erreur', 'Impossible d’ouvrir la caméra.');
      console.warn(e);
    }
  };

  const save = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Un titre est obligatoire.');
      return;
    }
    const lat = latitude.trim() ? Number.parseFloat(latitude) : null;
    const lng = longitude.trim() ? Number.parseFloat(longitude) : null;
    if ((latitude && Number.isNaN(lat)) || (longitude && Number.isNaN(lng))) {
      Alert.alert('Validation', 'Latitude/Longitude doivent être des nombres.');
      return;
    }

    setSaving(true);
    try {
      const list = await loadObstacles();
      const newItem: Obstacle = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        latitude: lat,
        longitude: lng,
        photoUri: photoUri || null,
        createdAt: new Date().toISOString(),
      };
      const next = [newItem, ...list];
      await saveObstacles(next);
      navigation.goBack();
    } catch (e) {
      Alert.alert('Erreur', "Impossible d'enregistrer l'obstacle.");
      console.warn(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { paddingBottom: 32 }]}>
      <Text style={styles.h1}>Nouvel obstacle</Text>

      <Text style={styles.label}>Titre *</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Ex: Feu tricolore à démonter"
        style={styles.input}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Détails, qui appeler, etc."
        style={[styles.input, { height: 90 }]}
        multiline
      />

      <Text style={styles.label}>Coordonnées (optionnel)</Text>
      <View style={styles.row}>
        <TextInput
          value={latitude}
          onChangeText={setLatitude}
          placeholder="Latitude"
          keyboardType="decimal-pad"
          style={[styles.input, styles.inputHalf]}
        />
        <TextInput
          value={longitude}
          onChangeText={setLongitude}
          placeholder="Longitude"
          keyboardType="decimal-pad"
          style={[styles.input, styles.inputHalf]}
        />
      </View>
      <TouchableOpacity style={styles.secondaryBtn} onPress={useMyPosition} disabled={loadingPos}>
        <Text style={styles.secondaryBtnText}>
          {loadingPos ? 'Récupération…' : 'Utiliser ma position actuelle'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Photo (optionnel)</Text>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.photoPlaceholder]}>
          <Text style={{ color: '#666' }}>Aucune photo</Text>
        </View>
      )}
      <TouchableOpacity style={styles.secondaryBtn} onPress={takePhoto}>
        <Text style={styles.secondaryBtnText}>Prendre une photo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.primaryBtn} onPress={save} disabled={saving}>
        <Text style={styles.primaryBtnText}>{saving ? 'Enregistrement…' : 'Enregistrer'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F7F7F7' },
  h1: { fontSize: 22, fontWeight: '700', marginVertical: 12 },
  label: { fontWeight: '600', marginTop: 12, marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 4,
  },
  inputHalf: { flex: 1 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  primaryBtn: {
    marginTop: 16,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryBtnText: { color: 'white', fontWeight: '700', fontSize: 16 },
  secondaryBtn: {
    marginTop: 8,
    backgroundColor: '#E8EEF9',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#1F4ED8', fontWeight: '700' },
  photo: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    backgroundColor: '#eee',
    marginTop: 4,
  },
  photoPlaceholder: { alignItems: 'center', justifyContent: 'center' },
});
