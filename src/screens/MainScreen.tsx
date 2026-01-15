import React, { useState, useRef, useEffect, useCallback } from 'react';
import { StyleSheet, View, StatusBar, Alert } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { VideoPlayer, VideoPlayerRef } from '../components/VideoPlayer';
import { WebViewPlayer } from '../components/WebViewPlayer';
import { SeekBar } from '../components/SeekBar';
import { ControlPanel } from '../components/ControlPanel';
import { BannerAd } from '../components/BannerAd';
import { VideoSourceSelector } from '../components/VideoSourceSelector';
import { useVideo } from '../contexts/VideoContext';
import { useSubscription } from '../contexts/SubscriptionContext';
import { useSharedUrl } from '../hooks/useSharedUrl';
import { useLanguage } from '../contexts/LanguageContext';

interface MainScreenProps {
  onOpenSettings: () => void;
}

export const MainScreen: React.FC<MainScreenProps> = ({ onOpenSettings }) => {
  const {
    leftVideo,
    rightVideo,
    isPlaying,
    playbackSpeed,
    syncOffset,
    totalPlayTime,
    setLeftVideo,
    setRightVideo,
    setIsPlaying,
    setPlaybackSpeed,
    setSyncOffset,
    setLeftPosition,
    setRightPosition,
    setLeftDuration,
    setRightDuration,
    addPlayTime,
  } = useVideo();

  const { isSubscribed } = useSubscription();
  const { t } = useLanguage();

  const [leftSelectorVisible, setLeftSelectorVisible] = useState(false);
  const [rightSelectorVisible, setRightSelectorVisible] = useState(false);

  const leftVideoRef = useRef<VideoPlayerRef>(null);
  const rightVideoRef = useRef<VideoPlayerRef>(null);

  const lastAdTimeRef = useRef(0);
  const playTimeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    return () => {
      ScreenOrientation.unlockAsync();
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      playTimeIntervalRef.current = setInterval(() => {
        addPlayTime(1);
      }, 1000);
    } else {
      if (playTimeIntervalRef.current) {
        clearInterval(playTimeIntervalRef.current);
        playTimeIntervalRef.current = null;
      }
    }

    return () => {
      if (playTimeIntervalRef.current) {
        clearInterval(playTimeIntervalRef.current);
      }
    };
  }, [isPlaying, addPlayTime]);

  useEffect(() => {
    if (!isSubscribed && totalPlayTime > 0) {
      const tenMinutes = 600;
      if (Math.floor(totalPlayTime / tenMinutes) > Math.floor(lastAdTimeRef.current / tenMinutes)) {
        lastAdTimeRef.current = totalPlayTime;
        setIsPlaying(false);
        Alert.alert(t('ad'), t('adMessage'), [
          { text: t('ok'), onPress: () => setIsPlaying(true) },
        ]);
      }
    }
  }, [totalPlayTime, isSubscribed, setIsPlaying]);

  const handleSeek = useCallback((position: number) => {
    if (leftVideo.sourceType === 'upload' && leftVideoRef.current) {
      leftVideoRef.current.seekTo(position);
    }
    if (rightVideo.uri && rightVideoRef.current) {
      const adjustedPosition = Math.max(0, position + syncOffset);
      rightVideoRef.current.seekTo(adjustedPosition);
    }
  }, [leftVideo.sourceType, rightVideo.uri, syncOffset]);

  const handlePlayPause = useCallback(() => {
    setIsPlaying(!isPlaying);
  }, [isPlaying, setIsPlaying]);

  const handleLeftUpload = useCallback((uri: string) => {
    setLeftVideo(uri, 'upload');
  }, [setLeftVideo]);

  const handleLeftUrl = useCallback((url: string) => {
    setLeftVideo(url, 'url');
  }, [setLeftVideo]);

  const handleRightUpload = useCallback((uri: string) => {
    setRightVideo(uri);
  }, [setRightVideo]);

  // 共有URL・クリップボードからの動画URL受信
  useSharedUrl({
    onUrlReceived: handleLeftUrl,
  });

  const maxDuration = Math.max(leftVideo.duration, rightVideo.duration);
  const currentPosition = leftVideo.sourceType === 'upload' ? leftVideo.position : rightVideo.position;

  const canSyncSeek = leftVideo.sourceType === 'upload' && rightVideo.uri;

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <View style={styles.videoArea}>
        {leftVideo.sourceType === 'url' && leftVideo.uri ? (
          <WebViewPlayer
            url={leftVideo.uri}
            onSelectVideo={() => setLeftSelectorVisible(true)}
            label={t('referenceVideo')}
          />
        ) : (
          <VideoPlayer
            ref={leftVideoRef}
            uri={leftVideo.uri}
            isPlaying={isPlaying}
            playbackSpeed={playbackSpeed}
            onPositionChange={setLeftPosition}
            onDurationChange={setLeftDuration}
            onSelectVideo={() => setLeftSelectorVisible(true)}
            label={t('referenceVideo')}
          />
        )}

        <BannerAd />

        <VideoPlayer
          ref={rightVideoRef}
          uri={rightVideo.uri}
          isPlaying={isPlaying}
          playbackSpeed={playbackSpeed}
          onPositionChange={setRightPosition}
          onDurationChange={setRightDuration}
          onSelectVideo={() => setRightSelectorVisible(true)}
          label={t('myVideo')}
        />
      </View>

      <SeekBar
        position={currentPosition}
        duration={maxDuration}
        onSeek={handleSeek}
        disabled={!canSyncSeek}
      />

      <ControlPanel
        isPlaying={isPlaying}
        playbackSpeed={playbackSpeed}
        syncOffset={syncOffset}
        onPlayPause={handlePlayPause}
        onSpeedChange={setPlaybackSpeed}
        onOffsetChange={setSyncOffset}
        onSettings={onOpenSettings}
      />

      <VideoSourceSelector
        visible={leftSelectorVisible}
        onClose={() => setLeftSelectorVisible(false)}
        onSelectUpload={handleLeftUpload}
        onSelectUrl={handleLeftUrl}
        showUrlOption={true}
        title={t('selectReferenceVideo')}
      />

      <VideoSourceSelector
        visible={rightSelectorVisible}
        onClose={() => setRightSelectorVisible(false)}
        onSelectUpload={handleRightUpload}
        onSelectUrl={() => {}}
        showUrlOption={false}
        title={t('selectMyVideo')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  videoArea: {
    flex: 1,
    flexDirection: 'row',
  },
});
