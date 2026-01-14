import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useSubscription } from '../contexts/SubscriptionContext';
import { useVideo } from '../contexts/VideoContext';

interface SettingsScreenProps {
  onClose: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onClose }) => {
  const { isSubscribed, setIsSubscribed } = useSubscription();
  const { resetVideos, totalPlayTime } = useVideo();

  const handleSubscribe = () => {
    Alert.alert(
      'プレミアム会員',
      '月額 ¥500 で広告を非表示にできます。\n\n（実際のアプリではApp Storeの課金画面が表示されます）',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '購入する（テスト）',
          onPress: () => {
            setIsSubscribed(true);
            Alert.alert('完了', 'プレミアム会員になりました！');
          },
        },
      ]
    );
  };

  const handleUnsubscribe = () => {
    Alert.alert('解約', 'サブスクリプションを解約しますか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '解約する（テスト）',
        style: 'destructive',
        onPress: () => {
          setIsSubscribed(false);
          Alert.alert('完了', 'サブスクリプションを解約しました。');
        },
      },
    ]);
  };

  const handleReset = () => {
    Alert.alert('リセット', '動画をリセットしますか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: 'リセット',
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
      return `${hours}時間 ${minutes}分 ${secs}秒`;
    }
    return `${minutes}分 ${secs}秒`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.title}>設定</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>プレミアム会員</Text>
          <View style={styles.subscriptionCard}>
            <View style={styles.subscriptionInfo}>
              <Text style={styles.subscriptionStatus}>
                {isSubscribed ? '✓ 有効' : '未加入'}
              </Text>
              <Text style={styles.subscriptionPrice}>月額 ¥500</Text>
            </View>
            <View style={styles.subscriptionFeatures}>
              <Text style={styles.featureItem}>・ バナー広告非表示</Text>
              <Text style={styles.featureItem}>・ 動画広告非表示</Text>
            </View>
            {isSubscribed ? (
              <TouchableOpacity style={styles.unsubscribeButton} onPress={handleUnsubscribe}>
                <Text style={styles.unsubscribeButtonText}>解約する</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.subscribeButton} onPress={handleSubscribe}>
                <Text style={styles.subscribeButtonText}>プレミアム会員になる</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>統計</Text>
          <View style={styles.statsCard}>
            <Text style={styles.statsLabel}>総再生時間</Text>
            <Text style={styles.statsValue}>{formatPlayTime(totalPlayTime)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>使い方</Text>
          <View style={styles.helpCard}>
            <Text style={styles.helpItem}>1. 左側に見本動画を設定</Text>
            <Text style={styles.helpSubItem}>　 ・ ライブラリからアップロード</Text>
            <Text style={styles.helpSubItem}>　 ・ TikTok/Instagram/YouTubeのURL</Text>
            <Text style={styles.helpItem}>2. 右側に自分の動画をアップロード</Text>
            <Text style={styles.helpItem}>3. 再生ボタンで同時再生</Text>
            <Text style={styles.helpItem}>4. 速度調整でスロー再生</Text>
            <Text style={styles.helpItem}>5. オフセットでタイミング調整</Text>
          </View>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetButtonText}>動画をリセット</Text>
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
    textTransform: 'uppercase',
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
