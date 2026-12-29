export const videoPresets = {
  instagram: {
    id: 'JunibotReel',
    label: 'Instagram Reel',
    width: 720,
    height: 1280,
    fps: 30,
    durationInFrames: 1200,
    ratio: '9:16',
  },
  youtube: {
    id: 'JunibotYouTube',
    label: 'YouTube Video',
    width: 1280,
    height: 720,
    fps: 30,
    durationInFrames: 1200,
    ratio: '16:9',
  },
} as const;

export type VideoFormat = keyof typeof videoPresets;
export type VideoProps = { title: string; accent: string; format: VideoFormat };
export const defaultVideoProps: VideoProps = {
  title: 'Junibot',
  accent: '#e85d54',
  format: 'instagram',
};
export const videoConfig = videoPresets.instagram;
