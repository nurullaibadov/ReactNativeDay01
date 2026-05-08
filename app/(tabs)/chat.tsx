import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, SafeAreaView, Image, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { PROFILES } from '@/constants/MockData';
import { Ionicons } from '@expo/vector-icons';

const MOCK_MESSAGES = [
  { id: '1', profileId: '1', lastMessage: 'Hey! Are you free this weekend?', time: '2m ago', unread: true },
  { id: '2', profileId: '3', lastMessage: 'I loved your profile picture!', time: '1h ago', unread: false },
  { id: '3', profileId: '5', lastMessage: 'My dog says hi 🐶', time: '5h ago', unread: false },
];

export default function ChatScreen() {
  const { colors } = useTheme();

  const handleCreateDate = (profileName: string) => {
    Alert.alert(
      'Huzz Date Planner 🥂',
      `Where would you like to take ${profileName}?`,
      [
        { text: 'Cocktail Bar 🍸', onPress: () => Alert.alert('Rizz Level: HIGH', 'Booking request sent!') },
        { text: 'Coffee Date ☕️', onPress: () => Alert.alert('Rizz Level: CHILL', 'Suggestion sent!') },
        { text: 'Surprise Me! ✨', onPress: () => Alert.alert('Rizz Level: MYSTERIOUS', 'Our AI is picking a spot...') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const renderItem = ({ item }: { item: typeof MOCK_MESSAGES[0] }) => {
    const profile = PROFILES.find(p => p.id === item.profileId);
    if (!profile) return null;

    return (
      <TouchableOpacity style={[styles.chatItem, { borderBottomColor: colors.border }]}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: profile.image }} style={styles.avatar} />
          {item.unread && <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]} />}
        </View>
        
        <View style={styles.chatInfo}>
          <View style={styles.chatHeader}>
            <Text style={[styles.name, { color: colors.text }]}>{profile.name}</Text>
            <Text style={[styles.time, { color: colors.text, opacity: 0.5 }]}>{item.time}</Text>
          </View>
          <Text style={[styles.lastMessage, { color: colors.text, opacity: 0.7 }]} numberOfLines={1}>
            {item.lastMessage}
          </Text>
        </View>

        <TouchableOpacity 
          style={[styles.dateButton, { backgroundColor: colors.card, borderColor: colors.primary }]}
          onPress={() => handleCreateDate(profile.name)}
        >
          <Ionicons name="calendar" size={16} color={colors.primary} />
          <Text style={[styles.dateButtonText, { color: colors.primary }]}>Date</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.matchesContainer}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>New Matches</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={PROFILES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.matchesList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.matchItem}>
              <Image source={{ uri: item.image }} style={styles.matchAvatar} />
              <Text style={[styles.matchName, { color: colors.text }]}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <View style={styles.messagesContainer}>
        <Text style={[styles.sectionTitle, { color: colors.text, paddingHorizontal: 20 }]}>Messages</Text>
        <FlatList
          data={MOCK_MESSAGES}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="chatbubbles-outline" size={64} color={colors.text} style={{ opacity: 0.2 }} />
              <Text style={[styles.emptyText, { color: colors.text, opacity: 0.5 }]}>No messages yet. Get swiping!</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  matchesContainer: {
    paddingVertical: 20,
    paddingLeft: 20,
  },
  matchesList: {
    paddingRight: 20,
  },
  matchItem: {
    alignItems: 'center',
    marginRight: 15,
  },
  matchAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#FF5A33',
  },
  matchName: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
  },
  messagesContainer: {
    flex: 1,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  unreadBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#fff',
  },
  chatInfo: {
    flex: 1,
    marginLeft: 15,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  time: {
    fontSize: 12,
  },
  lastMessage: {
    fontSize: 14,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    marginLeft: 10,
    gap: 4,
  },
  dateButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    marginTop: 20,
    fontSize: 16,
  },
});
