import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type VideoSourceType = 'upload' | 'url' | null;

export interface VideoState {
  uri: string | null;
  sourceType: VideoSourceType;
  duration: number;
  position: number;
}

interface VideoContextType {
  leftVideo: VideoState;
  rightVideo: VideoState;
  isPlaying: boolean;
  playbackSpeed: number;
  syncOffset: number;
  totalPlayTime: number;
  setLeftVideo: (uri: string | null, sourceType: VideoSourceType) => void;
  setRightVideo: (uri: string | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setPlaybackSpeed: (speed: number) => void;
  setSyncOffset: (offset: number) => void;
  setLeftPosition: (position: number) => void;
  setRightPosition: (position: number) => void;
  setLeftDuration: (duration: number) => void;
  setRightDuration: (duration: number) => void;
  addPlayTime: (seconds: number) => void;
  resetVideos: () => void;
}

const defaultVideoState: VideoState = {
  uri: null,
  sourceType: null,
  duration: 0,
  position: 0,
};

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export const VideoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [leftVideo, setLeftVideoState] = useState<VideoState>(defaultVideoState);
  const [rightVideo, setRightVideoState] = useState<VideoState>(defaultVideoState);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [syncOffset, setSyncOffset] = useState(0);
  const [totalPlayTime, setTotalPlayTime] = useState(0);

  const setLeftVideo = useCallback((uri: string | null, sourceType: VideoSourceType) => {
    setLeftVideoState(prev => ({ ...prev, uri, sourceType, position: 0 }));
  }, []);

  const setRightVideo = useCallback((uri: string | null) => {
    setRightVideoState(prev => ({ ...prev, uri, sourceType: 'upload', position: 0 }));
  }, []);

  const setLeftPosition = useCallback((position: number) => {
    setLeftVideoState(prev => ({ ...prev, position }));
  }, []);

  const setRightPosition = useCallback((position: number) => {
    setRightVideoState(prev => ({ ...prev, position }));
  }, []);

  const setLeftDuration = useCallback((duration: number) => {
    setLeftVideoState(prev => ({ ...prev, duration }));
  }, []);

  const setRightDuration = useCallback((duration: number) => {
    setRightVideoState(prev => ({ ...prev, duration }));
  }, []);

  const addPlayTime = useCallback((seconds: number) => {
    setTotalPlayTime(prev => prev + seconds);
  }, []);

  const resetVideos = useCallback(() => {
    setLeftVideoState(defaultVideoState);
    setRightVideoState(defaultVideoState);
    setIsPlaying(false);
    setSyncOffset(0);
  }, []);

  return (
    <VideoContext.Provider
      value={{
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
        resetVideos,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
};

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideo must be used within a VideoProvider');
  }
  return context;
};
