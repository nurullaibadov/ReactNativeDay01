import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import WalletCard from '@/components/WalletCard';
import { Ionicons } from '@expo/vector-icons';

export default function WalletScreen() {
  const { colors, isDark } = useTheme();
  const [balance, setBalance] = useState(150);

  const handlePurchase = (amount: number, tokens: number) => {
    Alert.alert(
      'Confirm Purchase',
      `Buy ${tokens} Huzz Tokens for $${amount}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Pay with Apple Pay', 
          onPress: () => {
            setBalance(prev => prev + tokens);
            Alert.alert('Success', 'Payment processed via Apple Pay! 🍎');
          }
        },
        { 
          text: 'Pay with Google Pay', 
          onPress: () => {
            setBalance(prev => prev + tokens);
            Alert.alert('Success', 'Payment processed via Google Pay! 🤖');
          }
        }
      ]
    );
  };

  const PLANS = [
    { id: 1, tokens: 50, price: 4.99, popular: false },
    { id: 2, tokens: 150, price: 9.99, popular: true },
    { id: 3, tokens: 500, price: 24.99, popular: false },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <WalletCard balance={balance} />
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Boost Your Rizz</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.text, opacity: 0.6 }]}>
            Use tokens for SuperLikes, Rewinds, and Profile Boosts.
          </Text>
        </View>

        <View style={styles.plans}>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[
                styles.planCard,
                { backgroundColor: colors.card, borderColor: plan.popular ? colors.primary : colors.border }
              ]}
              onPress={() => handlePurchase(plan.price, plan.tokens)}
            >
              {plan.popular && (
                <View style={[styles.popularBadge, { backgroundColor: colors.primary }]}>
                  <Text style={styles.popularText}>BEST VALUE</Text>
                </View>
              )}
              <View style={styles.planHeader}>
                <Ionicons name="flash" size={20} color={colors.primary} />
                <Text style={[styles.planTokens, { color: colors.text }]}>{plan.tokens}</Text>
              </View>
              <Text style={[styles.planPrice, { color: colors.text }]}>${plan.price}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.securityInfo, { backgroundColor: colors.card }]}>
          <Ionicons name="shield-checkmark" size={20} color="#4CAF50" />
          <Text style={[styles.securityText, { color: colors.text }]}>
            Secure payments via Apple Pay & Google Pay. Your data is protected.
          </Text>
        </View>

        <TouchableOpacity 
          style={[styles.externalWallet, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => Alert.alert('Coming Soon', 'Crypto wallet integration is on the way! 🚀')}
        >
          <Ionicons name="card" size={20} color={colors.primary} />
          <Text style={[styles.externalWalletText, { color: colors.text }]}>Connect External Wallet</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 24,
  },
  section: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  sectionSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  plans: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  planCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    position: 'relative',
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  popularText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  planTokens: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  planPrice: {
    fontSize: 16,
    fontWeight: '600',
    opacity: 0.8,
  },
  securityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  securityText: {
    flex: 1,
    fontSize: 12,
    opacity: 0.7,
  },
  externalWallet: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
    marginBottom: 40,
  },
  externalWalletText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
