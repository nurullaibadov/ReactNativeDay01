import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Switch, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { colors, theme, toggleTheme, isDark } = useTheme();

  const SETTINGS_OPTIONS = [
    { id: 1, title: 'Edit Profile', icon: <Ionicons name="person" size={20} color={colors.text} /> },
    { id: 2, title: 'Safety Center', icon: <Ionicons name="shield-checkmark" size={20} color={colors.text} /> },
    { id: 3, title: 'Notifications', icon: <Ionicons name="notifications" size={20} color={colors.text} /> },
    { id: 4, title: 'Help & Support', icon: <Ionicons name="help-circle" size={20} color={colors.text} /> },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop' }} 
            style={styles.profileImage} 
          />
          <TouchableOpacity style={[styles.cameraButton, { backgroundColor: colors.primary }]}>
            <Ionicons name="camera" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={[styles.name, { color: colors.text }]}>Alex, 26</Text>
        <View style={styles.badgeContainer}>
          <View style={[styles.premiumBadge, { backgroundColor: colors.primary }]}>
            <Ionicons name="flash" size={14} color="#fff" />
            <Text style={styles.premiumText}>HUZZ PLATINUM</Text>
          </View>
        </View>
      </View>

      <View style={[styles.statsContainer, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.primary }]}>1.2k</Text>
          <Text style={[styles.statLabel, { color: colors.text, opacity: 0.6 }]}>HUZZ</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.accent }]}>85</Text>
          <Text style={[styles.statLabel, { color: colors.text, opacity: 0.6 }]}>MATCHES</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.secondary }]}>92%</Text>
          <Text style={[styles.statLabel, { color: colors.text, opacity: 0.6 }]}>RIZZ</Text>
        </View>
      </View>

      <View style={[styles.challengeCard, { backgroundColor: colors.secondary }]}>
        <View style={styles.challengeInfo}>
          <Text style={styles.challengeTitle}>Daily Rizz Challenge ⚡️</Text>
          <Text style={styles.challengeDesc}>Compliment 3 matches today to get 50 Huzz Tokens!</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressInner, { width: '66%', backgroundColor: colors.accent }]} />
          </View>
        </View>
        <Ionicons name="trophy" size={40} color="#fff" opacity={0.3} />
      </View>

      <View style={styles.section}>
        <View style={[styles.settingItem, { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
          <View style={styles.settingLeft}>
            {isDark ? <Ionicons name="moon" size={20} color={colors.text} /> : <Ionicons name="sunny" size={20} color={colors.text} />}
            <Text style={[styles.settingTitle, { color: colors.text }]}>Night Mode</Text>
          </View>
          <Switch 
            value={isDark} 
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: colors.primary }}
            thumbColor={isDark ? '#fff' : '#f4f3f4'}
          />
        </View>

        {SETTINGS_OPTIONS.map((option) => (
          <TouchableOpacity 
            key={option.id} 
            style={[styles.settingItem, { borderBottomWidth: 1, borderBottomColor: colors.border }]}
          >
            <View style={styles.settingLeft}>
              {option.icon}
              <Text style={[styles.settingTitle, { color: colors.text }]}>{option.title}</Text>
            </View>
            <Ionicons name="settings-sharp" size={18} color={colors.text} style={{ opacity: 0.3 }} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out" size={20} color="#F44336" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={[styles.versionText, { color: colors.text, opacity: 0.4 }]}>Huzz App v1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#FF5A33',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  badgeContainer: {
    marginTop: 10,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  premiumText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    marginHorizontal: 20,
    borderRadius: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  statDivider: {
    width: 1,
    height: '60%',
    alignSelf: 'center',
  },
  challengeCard: {
    margin: 20,
    padding: 20,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  challengeInfo: {
    flex: 1,
    marginRight: 10,
  },
  challengeTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 5,
  },
  challengeDesc: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.8,
    marginBottom: 15,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    width: '100%',
  },
  progressInner: {
    height: '100%',
    borderRadius: 3,
  },
  section: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    gap: 10,
  },
  logoutText: {
    color: '#F44336',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 60,
  },
  versionText: {
    fontSize: 12,
  },
});
