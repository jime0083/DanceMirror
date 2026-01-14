import { useEffect, useCallback } from 'react';
import * as Linking from 'expo-linking';
import * as Clipboard from 'expo-clipboard';
import { Alert, AppState, AppStateStatus } from 'react-native';

interface UseSharedUrlProps {
  onUrlReceived: (url: string) => void;
}

const VIDEO_URL_PATTERNS = [
  /tiktok\.com/,
  /instagram\.com\/(p|reel|reels)\//,
  /youtube\.com\/watch/,
  /youtu\.be\//,
  /youtube\.com\/shorts/,
];

const isVideoUrl = (text: string): boolean => {
  return VIDEO_URL_PATTERNS.some(pattern => pattern.test(text));
};

export const useSharedUrl = ({ onUrlReceived }: UseSharedUrlProps) => {
  const handleUrl = useCallback((url: string) => {
    const parsed = Linking.parse(url);

    if (parsed.queryParams?.url) {
      const sharedUrl = decodeURIComponent(parsed.queryParams.url as string);
      if (isVideoUrl(sharedUrl)) {
        Alert.alert(
          '見本動画を設定',
          '共有された動画を見本動画として使用しますか？',
          [
            { text: 'キャンセル', style: 'cancel' },
            { text: '使用する', onPress: () => onUrlReceived(sharedUrl) },
          ]
        );
      }
    }
  }, [onUrlReceived]);

  const checkClipboard = useCallback(async () => {
    try {
      const hasString = await Clipboard.hasStringAsync();
      if (!hasString) return;

      const text = await Clipboard.getStringAsync();
      if (text && isVideoUrl(text)) {
        Alert.alert(
          '動画URLを検出',
          'クリップボードに動画URLがあります。\n見本動画として使用しますか？',
          [
            { text: '使用しない', style: 'cancel' },
            {
              text: '使用する',
              onPress: async () => {
                onUrlReceived(text);
                await Clipboard.setStringAsync('');
              },
            },
          ]
        );
      }
    } catch (error) {
      // Clipboard access denied or error
    }
  }, [onUrlReceived]);

  useEffect(() => {
    const getInitialUrl = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        handleUrl(initialUrl);
      } else {
        checkClipboard();
      }
    };

    getInitialUrl();

    const subscription = Linking.addEventListener('url', (event) => {
      handleUrl(event.url);
    });

    return () => {
      subscription.remove();
    };
  }, [handleUrl, checkClipboard]);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        checkClipboard();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [checkClipboard]);

  return { checkClipboard };
};
