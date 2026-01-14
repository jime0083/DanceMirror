import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Slider from '@react-native-community/slider';

interface SeekBarProps {
  position: number;
  duration: number;
  onSeek: (position: number) => void;
  disabled?: boolean;
}

const formatTime = (milliseconds: number): string => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const SeekBar: React.FC<SeekBarProps> = ({ position, duration, onSeek, disabled = false }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.time}>{formatTime(position)}</Text>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={duration || 1}
        value={position}
        onSlidingComplete={onSeek}
        minimumTrackTintColor="#6c5ce7"
        maximumTrackTintColor="#4a4a5e"
        thumbTintColor="#a29bfe"
        disabled={disabled}
      />
      <Text style={styles.time}>{formatTime(duration)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#1a1a2e',
  },
  slider: {
    flex: 1,
    marginHorizontal: 8,
  },
  time: {
    color: '#fff',
    fontSize: 12,
    minWidth: 45,
    textAlign: 'center',
  },
});
