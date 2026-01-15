import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useSubscription } from '../contexts/SubscriptionContext';
import { useVideo } from '../contexts/VideoContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../i18n/translations';

interface SettingsScreenProps {
  onClose: () => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'ja', label: '日本語' },
  { code: 'en', label: 'English' },
];

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onClose }) => {
  const { isSubscribed, setIsSubscribed } = useSubscription();
  const { resetVideos, totalPlayTime } = useVideo();
  const { language, setLanguage, t } = useLanguage();

  const handleSubscribe = () => {
    Alert.alert(
      t('premiumAlert'),
      t('premiumAlertMessage'),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('purchaseTest'),
          onPress: () => {
            setIsSubscribed(true);
            Alert.alert(t('completed'), t('becamePremium'));
          },
        },
      ]
    );
  };

  const handleUnsubscribe = () => {
    Alert.alert(t('unsubscribeConfirm'), t('unsubscribeMessage'), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('unsubscribeTest'),
        style: 'destructive',
        onPress: () => {
          setIsSubscribed(false);
          Alert.alert(t('completed'), t('unsubscribed'));
        },
      },
    ]);
  };

  const handleReset = () => {
    Alert.alert(t('resetConfirm'), t('resetMessage'), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('reset'),
        style: 'destructive',
        onPress: resetVideos,
      },
    ]);
  };

  const formatPlayTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}${t('hours')} ${minutes}${t('minutes')} ${secs}${t('seconds')}`;
    }
    return `${minutes}${t('minutes')} ${secs}${t('seconds')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('settings')}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {/* Language Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('language').toUpperCase()}</Text>
          <View style={styles.languageCard}>
            {LANGUAGES.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageButton,
                  language === lang.code && styles.languageButtonActive,
                ]}
                onPress={() => setLanguage(lang.code)}
              >
                <Text
                  style={[
                    styles.languageButtonText,
                    language === lang.code && styles.languageButtonTextActive,
                  ]}
                >
                  {lang.label}
                </Text>
                {language === lang.code && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Premium Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('premium').toUpperCase()}</Text>
          <View style={styles.subscriptionCard}>
            <View style={styles.subscriptionInfo}>
              <Text style={styles.subscriptionStatus}>
                {isSubscribed ? `✓ ${t('active')}` : t('notSubscribed')}
              </Text>
              <Text style={styles.subscriptionPrice}>{t('monthlyPrice')}</Text>
            </View>
            <View style={styles.subscriptionFeatures}>
              <Text style={styles.featureItem}>・ {t('noBannerAds')}</Text>
              <Text style={styles.featureItem}>・ {t('noVideoAds')}</Text>
            </View>
            {isSubscribed ? (
              <TouchableOpacity style={styles.unsubscribeButton} onPress={handleUnsubscribe}>
                <Text style={styles.unsubscribeButtonText}>{t('unsubscribe')}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.subscribeButton} onPress={handleSubscribe}>
                <Text style={styles.subscribeButtonText}>{t('subscribe')}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Statistics Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('statistics').toUpperCase()}</Text>
          <View style={styles.statsCard}>
            <Text style={styles.statsLabel}>{t('totalPlayTime')}</Text>
            <Text style={styles.statsValue}>{formatPlayTime(totalPlayTime)}</Text>
          </View>
        </View>

        {/* How to Use Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('howToUse').toUpperCase()}</Text>
          <View style={styles.helpCard}>
            <Text style={styles.helpItem}>{t('howToStep1')}</Text>
            <Text style={styles.helpSubItem}>{t('howToStep1Sub1')}</Text>
            <Text style={styles.helpSubItem}>{t('howToStep1Sub2')}</Text>
            <Text style={styles.helpItem}>{t('howToStep2')}</Text>
            <Text style={styles.helpItem}>{t('howToStep3')}</Text>
            <Text style={styles.helpItem}>{t('howToStep4')}</Text>
            <Text style={styles.helpItem}>{t('howToStep5')}</Text>
          </View>
        </View>

        {/* Reset Section */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetButtonText}>{t('resetVideos')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.version}>DanceMirror v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a3e',
  },
  closeButton: {
    color: '#fff',
    fontSize: 20,
    padding: 8,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 36,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#888',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  languageCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    overflow: 'hidden',
  },
  languageButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a3e',
  },
  languageButtonActive: {
    backgroundColor: '#252540',
  },
  languageButtonText: {
    color: '#fff',
    fontSize: 15,
  },
  languageButtonTextActive: {
    fontWeight: 'bold',
  },
  checkmark: {
    color: '#6c5ce7',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subscriptionCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
  },
  subscriptionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subscriptionStatus: {
    color: '#6c5ce7',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subscriptionPrice: {
    color: '#fff',
    fontSize: 16,
  },
  subscriptionFeatures: {
    marginBottom: 16,
  },
  featureItem: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 4,
  },
  subscribeButton: {
    backgroundColor: '#6c5ce7',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  subscribeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  unsubscribeButton: {
    backgroundColor: '#3a3a4e',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  unsubscribeButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  statsCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statsLabel: {
    color: '#888',
    fontSize: 14,
  },
  statsValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  helpCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
  },
  helpItem: {
    color: '#fff',
    fontSize: 13,
    marginBottom: 8,
  },
  helpSubItem: {
    color: '#888',
    fontSize: 12,
    marginBottom: 4,
  },
  resetButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  version: {
    color: '#555',
    fontSize: 12,
  },
});
