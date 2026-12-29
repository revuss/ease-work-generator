import { Composition } from 'remotion';
import { defaultVideoProps, videoPresets } from './config';
import { JunibotVideo } from './JunibotVideo';

export function RemotionRoot() {
  return (
    <>
      {Object.entries(videoPresets).map(([format, preset]) => (
        <Composition
          key={format}
          id={preset.id}
          width={preset.width}
          height={preset.height}
          fps={preset.fps}
          durationInFrames={preset.durationInFrames}
          component={JunibotVideo}
          defaultProps={{
            ...defaultVideoProps,
            format: format as keyof typeof videoPresets,
          }}
        />
      ))}
    </>
  );
}
