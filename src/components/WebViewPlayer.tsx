import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import { useLanguage } from '../contexts/LanguageContext';

interface WebViewPlayerProps {
  url: string | null;
  onSelectVideo: () => void;
  label: string;
}

export const WebViewPlayer: React.FC<WebViewPlayerProps> = ({ url, onSelectVideo, label }) => {
  const { t } = useLanguage();

  if (!url) {
    return (
      <TouchableOpacity style={styles.placeholder} onPress={onSelectVideo}>
        <Text style={styles.placeholderText}>{label}</Text>
        <Text style={styles.placeholderSubtext}>{t('tapToSelect')}</Text>
      </TouchableOpacity>
    );
  }

  const embedUrl = convertToEmbedUrl(url);

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: embedUrl }}
        style={styles.webview}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        javaScriptEnabled
      />
      <TouchableOpacity style={styles.changeButton} onPress={onSelectVideo}>
        <Text style={styles.changeButtonText}>{t('change')}</Text>
      </TouchableOpacity>
    </View>
  );
};

const convertToEmbedUrl = (url: string): string => {
  if (url.includes('tiktok.com')) {
    const videoId = url.match(/video\/(\d+)/)?.[1];
    if (videoId) {
      return `https://www.tiktok.com/embed/v2/${videoId}`;
    }
  }

  if (url.includes('instagram.com')) {
    const match = url.match(/\/(p|reel)\/([^/?]+)/);
    if (match) {
      return `https://www.instagram.com/${match[1]}/${match[2]}/embed`;
    }
  }

  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    let videoId = '';
    if (url.includes('youtu.be')) {
      videoId = url.split('youtu.be/')[1]?.split('?')[0] || '';
    } else {
      videoId = url.match(/[?&]v=([^&]+)/)?.[1] || '';
    }
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
  }

  return url;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    position: 'relative',
  },
  webview: {
    flex: 1,
    backgroundColor: '#000',
  },
  placeholder: {
    flex: 1,
    backgroundColor: '#2a2a3e',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    margin: 4,
  },
  placeholderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  placeholderSubtext: {
    color: '#888',
    fontSize: 12,
  },
  changeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  changeButtonText: {
    color: '#fff',
    fontSize: 12,
  },
});
