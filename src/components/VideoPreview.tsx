import { Player, type PlayerRef } from '@remotion/player';
import type { RefObject } from 'react';
import { useEffect } from 'react';
import { chapters } from '../data/junibot';
import { type VideoProps, videoPresets } from '../video/config';
import { JunibotVideo } from '../video/JunibotVideo';

export default function VideoPreview({
  busy,
  playerRef,
  onChapterChange,
  ...props
}: VideoProps & {
  busy: boolean;
  playerRef: RefObject<PlayerRef | null>;
  onChapterChange: (id: string) => void;
}) {
  const preset = videoPresets[props.format];
  useEffect(() => {
    if (busy) playerRef.current?.pause();
  }, [busy, playerRef]);
  useEffect(() => {
    const instance = playerRef.current;
    if (!instance) return;
    const track = () => {
      const time = instance.getCurrentFrame() / preset.fps;
      const chapter = chapters.find(
        (item) => time >= item.from && time < item.to,
      );
      if (chapter) onChapterChange(chapter.id);
    };
    instance.addEventListener('frameupdate', track);
    return () => instance.removeEventListener('frameupdate', track);
  }, [playerRef, preset.fps, onChapterChange]);
  return (
    <Player
      ref={playerRef}
      component={JunibotVideo}
      inputProps={props}
      compositionWidth={preset.width}
      compositionHeight={preset.height}
      durationInFrames={preset.durationInFrames}
      fps={preset.fps}
      initialFrame={32}
      controls
      loop
      style={{ width: '100%', aspectRatio: `${preset.width}/${preset.height}` }}
    />
  );
}
