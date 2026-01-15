import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';

interface ControlPanelProps {
  isPlaying: boolean;
  playbackSpeed: number;
  syncOffset: number;
  onPlayPause: () => void;
  onSpeedChange: (speed: number) => void;
  onOffsetChange: (offset: number) => void;
  onSettings: () => void;
}

const SPEED_OPTIONS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

export const ControlPanel: React.FC<ControlPanelProps> = ({
  isPlaying,
  playbackSpeed,
  syncOffset,
  onPlayPause,
  onSpeedChange,
  onOffsetChange,
  onSettings,
}) => {
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity style={styles.playButton} onPress={onPlayPause}>
          <Text style={styles.playButtonText}>{isPlaying ? `⏸ ${t('pause')}` : `▶ ${t('play')}`}</Text>
        </TouchableOpacity>

        <View style={styles.speedContainer}>
          <Text style={styles.label}>{t('speed')}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.speedButtons}>
              {SPEED_OPTIONS.map((speed) => (
                <TouchableOpacity
                  key={speed}
                  style={[
                    styles.speedButton,
                    playbackSpeed === speed && styles.speedButtonActive,
                  ]}
                  onPress={() => onSpeedChange(speed)}
                >
                  <Text
                    style={[
                      styles.speedButtonText,
                      playbackSpeed === speed && styles.speedButtonTextActive,
                    ]}
                  >
                    {speed}x
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.offsetContainer}>
          <Text style={styles.label}>{t('offset')}</Text>
          <View style={styles.offsetControls}>
            <TouchableOpacity
              style={styles.offsetButton}
              onPress={() => onOffsetChange(syncOffset - 100)}
            >
              <Text style={styles.offsetButtonText}>-0.1s</Text>
            </TouchableOpacity>
            <Text style={styles.offsetValue}>{(syncOffset / 1000).toFixed(1)}s</Text>
            <TouchableOpacity
              style={styles.offsetButton}
              onPress={() => onOffsetChange(syncOffset + 100)}
            >
              <Text style={styles.offsetButtonText}>+0.1s</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.settingsButton} onPress={onSettings}>
          <Text style={styles.settingsButtonText}>⚙</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#16213e',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  playButton: {
    backgroundColor: '#6c5ce7',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  playButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  speedContainer: {
    flex: 1,
  },
  label: {
    color: '#888',
    fontSize: 10,
    marginBottom: 4,
  },
  speedButtons: {
    flexDirection: 'row',
    gap: 4,
  },
  speedButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: '#2a2a3e',
  },
  speedButtonActive: {
    backgroundColor: '#6c5ce7',
  },
  speedButtonText: {
    color: '#888',
    fontSize: 12,
  },
  speedButtonTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  offsetContainer: {
    alignItems: 'center',
  },
  offsetControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  offsetButton: {
    backgroundColor: '#2a2a3e',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
  },
  offsetButtonText: {
    color: '#fff',
    fontSize: 11,
  },
  offsetValue: {
    color: '#fff',
    fontSize: 12,
    minWidth: 40,
    textAlign: 'center',
  },
  settingsButton: {
    padding: 10,
  },
  settingsButtonText: {
    color: '#fff',
    fontSize: 20,
  },
});
