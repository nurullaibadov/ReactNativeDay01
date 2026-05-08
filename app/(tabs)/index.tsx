import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { PROFILES } from '@/constants/MockData';
import SwipeCard from '@/components/SwipeCard';
import { Ionicons } from '@expo/vector-icons';

export default function DiscoverScreen() {
  const { colors } = useTheme();
  const [profiles, setProfiles] = useState(PROFILES);

  const handleSwipeLeft = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSwipeRight = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  };

  const resetProfiles = () => {
    setProfiles(PROFILES);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.brandText, { color: colors.primary }]}>HUZZ</Text>
          <Text style={[styles.tagline, { color: colors.muted }]}>Find your rizz</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={[styles.headerButton, { backgroundColor: colors.card }]}>
            <Ionicons name="notifications-outline" size={20} color={colors.text} />
            <View style={[styles.notifBadge, { backgroundColor: colors.primary }]} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.headerButton, { backgroundColor: colors.card, marginLeft: 10 }]}>
            <Ionicons name="options" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.storiesContainer}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Now</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storiesList}>
          <TouchableOpacity style={styles.myStory}>
            <View style={[styles.storyCircle, { borderColor: colors.muted, borderStyle: 'dashed' }]}>
              <Ionicons name="add" size={30} color={colors.muted} />
            </View>
            <Text style={[styles.storyName, { color: colors.text }]}>Your Huzz</Text>
          </TouchableOpacity>
          
          {PROFILES.map((profile) => (
            <TouchableOpacity key={profile.id} style={styles.storyItem}>
              <View style={[styles.storyCircle, { borderColor: colors.primary }]}>
                <Image source={{ uri: profile.image }} style={styles.storyImage} />
                <View style={styles.onlineBadge} />
              </View>
              <Text style={[styles.storyName, { color: colors.text }]} numberOfLines={1}>{profile.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.cardContainer}>
        {profiles.length > 0 ? (
          profiles
            .map((profile, index) => (
              <SwipeCard
                key={profile.id}
                profile={profile}
                onSwipeLeft={handleSwipeLeft}
                onSwipeRight={handleSwipeRight}
                isFirst={index === profiles.length - 1}
              />
            ))
            .reverse()
        ) : (
          <View style={styles.noMoreCards}>
            <View style={styles.emptyIconContainer}>
              <Ionicons name="sparkles" size={60} color={colors.secondary} />
            </View>
            <Text style={[styles.noMoreText, { color: colors.text }]}>No more huzz in your area!</Text>
            <TouchableOpacity 
              style={[styles.resetButton, { backgroundColor: colors.primary }]} 
              onPress={resetProfiles}
            >
              <Ionicons name="refresh" size={20} color="#fff" />
              <Text style={styles.resetButtonText}>Reload Discover</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionButtonSmall, { backgroundColor: colors.card }]}>
          <Ionicons name="refresh" size={20} color="#FFD700" />
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionButtonLarge, { backgroundColor: '#F44336' }]}>
          <Ionicons name="close" size={32} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButtonLarge, { backgroundColor: colors.accent }]}>
          <Ionicons name="heart" size={32} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButtonSmall, { backgroundColor: colors.card }]}>
          <Ionicons name="flash" size={20} color={colors.secondary} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 15,
  },
  brandText: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: -4,
  },
  headerButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#fff',
  },
  storiesContainer: {
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    marginHorizontal: 25,
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  storiesList: {
    paddingHorizontal: 20,
    gap: 15,
  },
  myStory: {
    alignItems: 'center',
    width: 70,
  },
  storyItem: {
    alignItems: 'center',
    width: 70,
  },
  storyCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 2,
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  storyImage: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#34E89E',
    borderWidth: 2,
    borderColor: '#fff',
  },
  storyName: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  noMoreCards: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  emptyIconContainer: {
    marginBottom: 20,
    opacity: 0.8,
  },
  noMoreText: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 25,
    textAlign: 'center',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  resetButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 30,
    gap: 15,
  },
  actionButtonSmall: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  actionButtonLarge: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
});
