import React, { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { useLanguage } from '../contexts/LanguageContext';

interface VideoPlayerProps {
  uri: string | null;
  isPlaying: boolean;
  playbackSpeed: number;
  position?: number;
  onPositionChange?: (position: number) => void;
  onDurationChange?: (duration: number) => void;
  onSelectVideo: () => void;
  label: string;
}

export interface VideoPlayerRef {
  seekTo: (position: number) => void;
}

export const VideoPlayer = forwardRef<VideoPlayerRef, VideoPlayerProps>(
  ({ uri, isPlaying, playbackSpeed, position, onPositionChange, onDurationChange, onSelectVideo, label }, ref) => {
    const videoRef = useRef<Video>(null);
    const { t } = useLanguage();

    useImperativeHandle(ref, () => ({
      seekTo: async (pos: number) => {
        if (videoRef.current) {
          await videoRef.current.setPositionAsync(pos);
        }
      },
    }));

    useEffect(() => {
      if (videoRef.current && uri) {
        if (isPlaying) {
          videoRef.current.playAsync();
        } else {
          videoRef.current.pauseAsync();
        }
      }
    }, [isPlaying, uri]);

    useEffect(() => {
      if (videoRef.current && uri) {
        videoRef.current.setRateAsync(playbackSpeed, true);
      }
    }, [playbackSpeed, uri]);

    const handlePlaybackStatusUpdate = (status: AVPlaybackStatus) => {
      if (status.isLoaded) {
        if (onPositionChange && status.positionMillis !== undefined) {
          onPositionChange(status.positionMillis);
        }
        if (onDurationChange && status.durationMillis !== undefined) {
          onDurationChange(status.durationMillis);
        }
      }
    };

    if (!uri) {
      return (
        <TouchableOpacity style={styles.placeholder} onPress={onSelectVideo}>
          <Text style={styles.placeholderText}>{label}</Text>
          <Text style={styles.placeholderSubtext}>{t('tapToSelect')}</Text>
        </TouchableOpacity>
      );
    }

    return (
      <View style={styles.container}>
        <Video
          ref={videoRef}
          source={{ uri }}
          style={styles.video}
          resizeMode={ResizeMode.CONTAIN}
          isLooping
          onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
          shouldPlay={isPlaying}
        />
        <TouchableOpacity style={styles.changeButton} onPress={onSelectVideo}>
          <Text style={styles.changeButtonText}>{t('change')}</Text>
        </TouchableOpacity>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    position: 'relative',
  },
  video: {
    flex: 1,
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
