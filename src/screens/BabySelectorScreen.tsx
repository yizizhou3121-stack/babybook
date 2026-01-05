import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { useBaby } from '../context/BabyContext';
import { Colors } from '../constants/colors';

export default function BabySelectorScreen({ navigation }: any) {
  const { babies, selectedBaby, selectBaby, addBaby, getAgeString } = useBaby();
  const [showModal, setShowModal] = useState(false);
  const [newBaby, setNewBaby] = useState({ name: '', nickname: '', birthday: '', gender: 'female' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelect = (baby: any) => {
    selectBaby(baby);
    navigation.goBack();
  };

  const handleAddBaby = async () => {
    if (!newBaby.name || !newBaby.birthday) {
      Alert.alert('Error', 'Please enter name and birthday');
      return;
    }

    setIsSubmitting(true);
    const result = await addBaby(newBaby);
    setIsSubmitting(false);

    if (result.success) {
      setShowModal(false);
      setNewBaby({ name: '', nickname: '', birthday: '', gender: 'female' });
      Alert.alert('Success', `${newBaby.name} added!`);
    } else {
      Alert.alert('Error', result.message || 'Failed to add baby');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Select Baby</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView style={styles.content}>
        {babies.map((baby) => (
          <TouchableOpacity
            key={baby.id}
            style={[styles.babyCard, selectedBaby?.id === baby.id && styles.babyCardSelected]}
            onPress={() => handleSelect(baby)}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{baby.gender === 'male' ? '👦' : '👧'}</Text>
            </View>
            <View style={styles.babyInfo}>
              <Text style={styles.babyName}>{baby.name}</Text>
              {baby.nickname && <Text style={styles.babyNickname}>({baby.nickname})</Text>}
              <Text style={styles.babyAge}>{getAgeString(baby.birthday)} old</Text>
            </View>
            {selectedBaby?.id === baby.id && (
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addBabyButton} onPress={() => setShowModal(true)}>
          <Text style={styles.addBabyText}>+ Add {babies.length > 0 ? 'Another' : 'Your First'} Baby</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add Baby Modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Baby</Text>

            <Text style={styles.label}>Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Baby's name"
              value={newBaby.name}
              onChangeText={(text) => setNewBaby({ ...newBaby, name: text })}
            />

            <Text style={styles.label}>Nickname</Text>
            <TextInput
              style={styles.input}
              placeholder="Nickname (optional)"
              value={newBaby.nickname}
              onChangeText={(text) => setNewBaby({ ...newBaby, nickname: text })}
            />

            <Text style={styles.label}>Birthday * (YYYY-MM-DD)</Text>
            <TextInput
              style={styles.input}
              placeholder="2024-01-15"
              value={newBaby.birthday}
              onChangeText={(text) => setNewBaby({ ...newBaby, birthday: text })}
            />

            <Text style={styles.label}>Gender</Text>
            <View style={styles.genderRow}>
              <TouchableOpacity
                style={[styles.genderButton, newBaby.gender === 'female' && styles.genderSelected]}
                onPress={() => setNewBaby({ ...newBaby, gender: 'female' })}
              >
                <Text>👧 Female</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.genderButton, newBaby.gender === 'male' && styles.genderSelected]}
                onPress={() => setNewBaby({ ...newBaby, gender: 'male' })}
              >
                <Text>👦 Male</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowModal(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveButton, isSubmitting && styles.saveButtonDisabled]}
                onPress={handleAddBaby}
                disabled={isSubmitting}
              >
                <Text style={styles.saveButtonText}>{isSubmitting ? 'Adding...' : 'Add Baby'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.white,
  },
  backButton: { fontSize: 16, color: Colors.primary, fontWeight: '600' },
  title: { fontSize: 18, fontWeight: 'bold', color: Colors.text },
  content: { flex: 1, padding: 16 },
  babyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  babyCardSelected: { borderColor: Colors.primary },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: { fontSize: 28 },
  babyInfo: { flex: 1 },
  babyName: { fontSize: 18, fontWeight: 'bold', color: Colors.text },
  babyNickname: { fontSize: 14, color: Colors.textSecondary },
  babyAge: { fontSize: 12, color: Colors.primary, fontWeight: '600', marginTop: 4 },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: { color: Colors.white, fontWeight: 'bold' },
  addBabyButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.primary,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginTop: 8,
  },
  addBabyText: { color: Colors.primary, fontWeight: '600', fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: { backgroundColor: Colors.white, borderRadius: 24, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.text, marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  input: {
    height: 48,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
  },
  genderRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  genderButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  genderSelected: { borderColor: Colors.primary, backgroundColor: Colors.background },
  modalButtons: { flexDirection: 'row', gap: 12 },
  cancelButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  cancelButtonText: { color: Colors.text, fontWeight: '600' },
  saveButton: { flex: 1, padding: 14, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center' },
  saveButtonDisabled: { backgroundColor: Colors.gray },
  saveButtonText: { color: Colors.white, fontWeight: 'bold' },
});