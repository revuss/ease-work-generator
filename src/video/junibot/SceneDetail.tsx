import { useCurrentFrame } from 'remotion';
import { brand, type Chapter } from '../../data/junibot';

export function SceneDetail({
  chapter,
  portrait,
  accent,
}: {
  chapter: Chapter;
  portrait: boolean;
  accent: string;
}) {
  const frame = useCurrentFrame();
  const tool = ['GEAR + SCREW', 'SCREWDRIVER', 'WRENCH'][
    Math.min(2, Math.floor(frame / 90))
  ];
  const style = {
    position: 'absolute' as const,
    left: portrait ? 55 : 62,
    top: portrait ? 886 : 440,
    width: portrait ? 610 : 450,
    minHeight: 68,
    padding: portrait ? '20px 24px' : '15px 22px',
    borderRadius: 20,
    background: '#ffffffbc',
    border: '1px solid #ead8c8',
    color: brand.brown,
    fontSize: portrait ? 23 : 20,
    lineHeight: 1.45,
  };
  if (chapter.id === 'hint')
    return (
      <div style={style}>
        <strong style={{ color: accent }}>JuniBot · illustrative hint</strong>
        <div>“Check how the wheel connects to the axle.”</div>
      </div>
    );
  if (chapter.id === 'parents')
    return (
      <div style={style}>
        <strong style={{ color: accent }}>PARENT PROGRESS</strong>
        <div>Lesson progress · Learning time · Next activity</div>
      </div>
    );
  if (chapter.id === 'build')
    return (
      <div style={style}>
        <strong style={{ color: accent }}>EXPLORE THE PARTS</strong>
        <div>
          {tool}{' '}
          <span style={{ color: '#897264' }}>→ Select. Connect. Discover.</span>
        </div>
      </div>
    );
  if (chapter.id === 'meet')
    return (
      <div style={{ ...style, textAlign: 'center', fontWeight: 700 }}>
        GRADES 3–5 <span style={{ color: accent }}> / </span> LEARN THROUGH PLAY
      </div>
    );
  if (chapter.id === 'follow')
    return (
      <div
        style={{
          ...style,
          background: accent,
          color: brand.cream,
          fontWeight: 750,
          textAlign: 'center',
          fontSize: portrait ? 32 : 26,
        }}
      >
        Follow Junibot <span aria-hidden="true">↗</span>
      </div>
    );
  return (
    <div style={{ ...style, textAlign: 'center' }}>
      Gears. Wheels. Tools.{' '}
      <strong style={{ color: accent }}>Endless questions.</strong>
    </div>
  );
}
