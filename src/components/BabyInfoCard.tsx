import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useBaby } from '../context/BabyContext';
import { Colors } from '../constants/colors';

interface Props {
  baby: {
    name: string;
    nickname?: string;
    birthday: string;
    gender: string;
    height?: number;
    weight?: number;
  };
}

export default function BabyInfoCard({ baby }: Props) {
  const { getAgeString } = useBaby();

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{baby.gender === 'male' ? '👦' : '👧'}</Text>
        <View style={styles.genderBadge}>
          <Text style={styles.genderText}>{baby.gender === 'male' ? '♂' : '♀'}</Text>
        </View>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{baby.name}</Text>
          {baby.nickname && <Text style={styles.nickname}>({baby.nickname})</Text>}
        </View>

        <View style={styles.ageRow}>
          <Text style={styles.birthday}>🎂 {new Date(baby.birthday).toLocaleDateString()}</Text>
          <View style={styles.ageBadge}>
            <Text style={styles.ageText}>{getAgeString(baby.birthday)}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {baby.height && (
            <Text style={styles.stat}>📏 {baby.height}cm</Text>
          )}
          {baby.weight && (
            <Text style={styles.stat}>⚖️ {baby.weight}kg</Text>
          )}
          {!baby.height && !baby.weight && (
            <Text style={styles.statPlaceholder}>Tap to add growth data</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 2,
    borderColor: Colors.background,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: { fontSize: 36 },
  genderBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  genderText: { color: Colors.white, fontWeight: 'bold', fontSize: 12 },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  name: { fontSize: 22, fontWeight: 'bold', color: Colors.text },
  nickname: { fontSize: 14, color: Colors.textSecondary, marginLeft: 8 },
  ageRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  birthday: { fontSize: 13, color: Colors.textSecondary },
  ageBadge: {
    backgroundColor: Colors.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  ageText: { fontSize: 12, color: Colors.primary, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 16 },
  stat: { fontSize: 14, color: Colors.text, fontWeight: '500' },
  statPlaceholder: { fontSize: 13, color: Colors.gray, fontStyle: 'italic' },
});