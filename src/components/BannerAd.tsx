import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useSubscription } from '../contexts/SubscriptionContext';

interface BannerAdProps {
  width?: number;
}

export const BannerAd: React.FC<BannerAdProps> = ({ width = 60 }) => {
  const { isSubscribed } = useSubscription();

  if (isSubscribed) {
    return null;
  }

  return (
    <View style={[styles.container, { width }]}>
      <View style={styles.adPlaceholder}>
        <Text style={styles.adText}>広告</Text>
        <Text style={styles.adSubtext}>AD</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  adPlaceholder: {
    flex: 1,
    backgroundColor: '#2a2a3e',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    width: '100%',
    borderWidth: 1,
    borderColor: '#3a3a4e',
    borderStyle: 'dashed',
  },
  adText: {
    color: '#666',
    fontSize: 12,
    fontWeight: 'bold',
  },
  adSubtext: {
    color: '#555',
    fontSize: 10,
    marginTop: 4,
  },
});
