import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    RefreshControl,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import api from '../api/api';
import BabyInfoCard from '../components/BabyInfoCard';
import TimelineCard from '../components/TimelineCard';
import { Colors } from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { useBaby } from '../context/BabyContext';

export default function HomeScreen({ navigation }: any) {
  const { selectedBaby, babies } = useBaby();
  const { logout } = useAuth();
  const [timeline, setTimeline] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (selectedBaby) {
      fetchTimeline();
    }
  }, [selectedBaby]);

  const fetchTimeline = async () => {
    if (!selectedBaby) return;
    try {
      const posts = await api.getTimelinePosts(selectedBaby.id);
      setTimeline(posts || []);
    } catch (error) {
      console.log('Error fetching timeline:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchTimeline();
  };

  if (!selectedBaby && babies.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>👶</Text>
          <Text style={styles.emptyTitle}>Welcome to BabyBook!</Text>
          <Text style={styles.emptyText}>Add your first baby to get started</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('BabySelector')}
          >
            <Text style={styles.addButtonText}>Add Baby</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🍼 BabyBook</Text>
        </View>
        <TouchableOpacity onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
      >
        {/* Baby Info Card */}
        {selectedBaby && (
          <TouchableOpacity onPress={() => navigation.navigate('BabySelector')}>
            <BabyInfoCard baby={selectedBaby} />
          </TouchableOpacity>
        )}

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Growth')}>
            <Text style={styles.actionIcon}>📏</Text>
            <Text style={styles.actionText}>Growth</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Milestones')}>
            <Text style={styles.actionIcon}>⭐</Text>
            <Text style={styles.actionText}>Milestones</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>🎨</Text>
            <Text style={styles.actionText}>Works</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>👨‍👩‍👧</Text>
            <Text style={styles.actionText}>Family</Text>
          </TouchableOpacity>
        </View>

        {/* Timeline */}
        <Text style={styles.sectionTitle}>Timeline</Text>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 40 }} />
        ) : timeline.length > 0 ? (
          timeline.map((item) => <TimelineCard key={item.id} item={item} baby={selectedBaby} />)
        ) : (
          <View style={styles.emptyTimeline}>
            <Text style={styles.emptyTimelineText}>No posts yet</Text>
            <Text style={styles.emptyTimelineSubtext}>Capture precious moments!</Text>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  logoContainer: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  logo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.white,
  },
  logoutText: {
    color: Colors.primary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  quickActions: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  actionText: {
    fontSize: 12,
    color: Colors.text,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  addButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  addButtonText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  emptyTimeline: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTimelineText: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  emptyTimelineSubtext: {
    fontSize: 14,
    color: Colors.gray,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: Colors.white,
    fontWeight: '300',
    marginTop: -2,
  },
});
