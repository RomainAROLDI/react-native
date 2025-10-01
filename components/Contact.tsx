import { Linking, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { ContactType } from '../types';

interface ContactProps {
  item: ContactType;
}

export default function Contact({ item }: ContactProps) {
  const callNumber = (num: string) => {
    Linking.openURL(`tel:${num}`);
  };

  return (
    <TouchableOpacity style={styles.contact} onPress={() => callNumber(item.phone)}>
      <Text style={styles.contactName}>{item.name}</Text>
      <Text style={styles.contactPhone}>{item.phone}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  contact: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 8,
  },
  contactName: { fontWeight: '700', marginBottom: 4 },
  contactPhone: { color: '#1F4ED8' },
});
