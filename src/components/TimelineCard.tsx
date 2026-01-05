import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useBaby } from '../context/BabyContext';
import { Colors } from '../constants/colors';

interface Props {
  item: {
    id: string;
    content?: string;
    media?: string[];
    date: string;
    upload_by?: string;
    likes?: number;
    comments?: number;
  };
  baby: any;
}

export default function TimelineCard({ item, baby }: Props) {
  const { getAgeString } = useBaby();

  const getAgeAtPost = () => {
    if (!baby?.birthday) return '';
    const postDate = new Date(item.date);
    const birthDate = new Date(baby.birthday);
    
    let years = postDate.getFullYear() - birthDate.getFullYear();
    let months = postDate.getMonth() - birthDate.getMonth();
    let days = postDate.getDate() - birthDate.getDate();
    
    if (days < 0) { months--; days += 30; }
    if (months < 0) { years--; months += 12; }
    
    const parts = [];
    if (years > 0) parts.push(`${years}Y`);
    if (months > 0) parts.push(`${months}M`);
    if (days > 0 || parts.length === 0) parts.push(`${days}D`);
    return parts.join(' ');
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.date}>
          {formatDate(item.date)} <Text style={styles.age}>{getAgeAtPost()}</Text>
        </Text>
        <Text style={styles.uploader}>{item.upload_by || 'You'}</Text>
      </View>

      {item.content && <Text style={styles.content}>{item.content}</Text>}

      {item.media && item.media.length > 0 && (
        <View style={styles.mediaGrid}>
          {item.media.slice(0, 4).map((url, index) => (
            <Image key={index} source={{ uri: url }} style={styles.mediaImage} />
          ))}
        </View>
      )}

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text>❤️ {item.likes || 0}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text>💬 {item.comments || 0}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text>↗️ Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  date: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  age: { color: Colors.primary },
  uploader: { fontSize: 14, color: Colors.textSecondary },
  content: { padding: 16, paddingTop: 8, fontSize: 15, color: Colors.text, lineHeight: 22 },
  mediaGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  mediaImage: { width: '50%', aspectRatio: 1 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.lightGray,
  },
  actionButton: { padding: 8 },
});