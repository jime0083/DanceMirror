import { useEffect, useRef } from 'react';

interface UsePlaytimeProps {
  isPlaying: boolean;
  onPlayTimeUpdate: (seconds: number) => void;
  intervalMs?: number;
}

export const usePlaytime = ({
  isPlaying,
  onPlayTimeUpdate,
  intervalMs = 1000,
}: UsePlaytimeProps) => {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        onPlayTimeUpdate(intervalMs / 1000);
      }, intervalMs);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, onPlayTimeUpdate, intervalMs]);
};
