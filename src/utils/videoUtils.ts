export const formatTime = (milliseconds: number): string => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const formatPlayTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}時間 ${minutes}分 ${secs}秒`;
  }
  return `${minutes}分 ${secs}秒`;
};

export const convertToEmbedUrl = (url: string): string | null => {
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

export const isValidVideoUrl = (url: string): boolean => {
  const videoPatterns = [
    /tiktok\.com\/.*video/,
    /instagram\.com\/(p|reel)\//,
    /youtube\.com\/watch/,
    /youtu\.be\//,
  ];

  return videoPatterns.some((pattern) => pattern.test(url));
};

export const getVideoSourceType = (url: string): 'tiktok' | 'instagram' | 'youtube' | 'other' => {
  if (url.includes('tiktok.com')) return 'tiktok';
  if (url.includes('instagram.com')) return 'instagram';
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
  return 'other';
};
