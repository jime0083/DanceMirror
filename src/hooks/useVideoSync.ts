import { useCallback } from 'react';
import { VideoPlayerRef } from '../components/VideoPlayer';

interface UseVideoSyncProps {
  leftVideoRef: React.RefObject<VideoPlayerRef>;
  rightVideoRef: React.RefObject<VideoPlayerRef>;
  syncOffset: number;
  leftSourceType: 'upload' | 'url' | null;
}

export const useVideoSync = ({
  leftVideoRef,
  rightVideoRef,
  syncOffset,
  leftSourceType,
}: UseVideoSyncProps) => {
  const seekBoth = useCallback(
    async (position: number) => {
      const promises: Promise<void>[] = [];

      if (leftSourceType === 'upload' && leftVideoRef.current) {
        promises.push(
          new Promise((resolve) => {
            leftVideoRef.current?.seekTo(position);
            resolve();
          })
        );
      }

      if (rightVideoRef.current) {
        const adjustedPosition = Math.max(0, position + syncOffset);
        promises.push(
          new Promise((resolve) => {
            rightVideoRef.current?.seekTo(adjustedPosition);
            resolve();
          })
        );
      }

      await Promise.all(promises);
    },
    [leftVideoRef, rightVideoRef, syncOffset, leftSourceType]
  );

  const canSync = leftSourceType === 'upload';

  return {
    seekBoth,
    canSync,
  };
};
