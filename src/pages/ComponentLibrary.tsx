import { lazy, Suspense, useState } from 'react';
import { type ModelId, modelCatalog } from '../components/library/catalog';
import { kitTheme } from '../components/library/theme';
import { Button } from '../components/library/ui/Button';
import { ColourSwatch } from '../components/library/ui/ColourSwatch';
import { Heading } from '../components/library/ui/Heading';
import { Input } from '../components/library/ui/Input';
import { Text } from '../components/library/ui/Text';
import { PreviewBoundary } from '../components/PreviewBoundary';
import { WorkspaceHeader } from '../components/WorkspaceHeader';

const ModelPreview = lazy(() => import('../components/library/ModelPreview'));

export default function ComponentLibrary() {
  const [selected, setSelected] = useState<ModelId>('rover');
  const [accent, setAccent] = useState<string>(kitTheme.colours.coral);
  const [explosion, setExplosion] = useState(0);
  const [mission, setMission] = useState('Build your first rover');
  const [notice, setNotice] = useState('');
  const item =
    modelCatalog.find((model) => model.id === selected) ?? modelCatalog[0];

  return (
    <div className="app-shell">
      <WorkspaceHeader active="components" />
      <main className="component-library">
        <div className="workspace-heading">
          <div>
            <p className="eyebrow">ONE KIT. MANY LITTLE DISCOVERIES.</p>
            <h1>Component library</h1>
            <Text tone="muted">
              Reusable models, controls, colours and type. The same pieces used
              in both videos.
            </Text>
          </div>
        </div>
        <section aria-labelledby="models-heading">
          <Heading id="models-heading">3D building blocks</Heading>
          <div className="library-grid">
            <fieldset
              className="model-catalog"
              aria-label="Choose a 3D component"
            >
              {modelCatalog.map((model) => (
                <button
                  type="button"
                  key={model.id}
                  className={
                    selected === model.id
                      ? 'model-option is-active'
                      : 'model-option'
                  }
                  aria-pressed={selected === model.id}
                  onClick={() => setSelected(model.id)}
                >
                  <strong>{model.name}</strong>
                  <span>3D component ↗</span>
                </button>
              ))}
            </fieldset>
            <div className="library-preview-card">
              <PreviewBoundary key={selected}>
                <Suspense
                  fallback={
                    <div className="preview-message" role="status">
                      Loading the model…
                    </div>
                  }
                >
                  <ModelPreview
                    model={selected}
                    accent={accent}
                    explosion={explosion}
                  />
                </Suspense>
              </PreviewBoundary>
              <p className="preview-caption">
                Drag to rotate · Scroll to zoom · One preview at a time
              </p>
            </div>
            <aside className="component-details">
              <Heading as="h3" size="card">
                {item.name}
              </Heading>
              <Text tone="muted">{item.description}</Text>
              <Input
                label="Preview colour"
                disabled={!['rover', 'gear', 'screwdriver'].includes(selected)}
                type="color"
                value={accent}
                onChange={(event) => setAccent(event.target.value)}
              />
              {selected === 'rover' ? (
                <Input
                  label="Separate the rover parts"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={explosion}
                  onChange={(event) => setExplosion(Number(event.target.value))}
                  hint={`${Math.round(explosion * 100)}% exploded · This is the same Rover used in the reel.`}
                />
              ) : null}
              <div className="prop-reference">
                <strong>Available options</strong>
                <p>{item.props}</p>
                <pre>
                  <code>{item.usage}</code>
                </pre>
              </div>
            </aside>
          </div>
        </section>
        <section className="library-section" aria-labelledby="controls-heading">
          <Heading id="controls-heading">Everyday controls</Heading>
          <div className="library-control-grid">
            <div className="library-sample">
              <Heading as="h3" size="card">
                Buttons
              </Heading>
              <div className="sample-buttons">
                <Button onClick={() => setNotice('Primary button clicked.')}>
                  Start building ↗
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setNotice('Preview reset.');
                    setExplosion(0);
                    setAccent(kitTheme.colours.coral);
                  }}
                >
                  Reset preview ↻
                </Button>
                <Button disabled>Disabled</Button>
              </div>
              <Text tone="muted">
                Primary, secondary and disabled states. Keyboard focus and touch
                targets are shared.
              </Text>
              <p className="sample-notice" aria-live="polite">
                {notice}
              </p>
            </div>
            <div className="library-sample">
              <Heading as="h3" size="card">
                Inputs
              </Heading>
              <Input
                label="Mission name"
                value={mission}
                maxLength={48}
                onChange={(event) => setMission(event.target.value)}
                hint="A reusable label, input and helper message."
              />
              <Input
                label="Unavailable field"
                value="Disabled state"
                disabled
                readOnly
              />
            </div>
          </div>
        </section>
        <section className="library-section" aria-labelledby="type-heading">
          <Heading id="type-heading">Friendly, consistent typography</Heading>
          <div className="typography-sample">
            <span className="font-label">
              NUNITO · SELF-HOSTED · 400 / 600 / 700 / 800
            </span>
            <Heading as="h3" size="hero">
              Small parts.
              <br />
              Big discoveries.
            </Heading>
            <Text>
              Rounded and welcoming, with clear shapes for young learners.
              Nunito is used in the app, the scene headings, the helper cards
              and the exported subtitles.
            </Text>
            <Text tone="muted">
              Heading and Text components keep future screens in the same visual
              family.
            </Text>
          </div>
        </section>
        <section className="library-section" aria-labelledby="palette-heading">
          <Heading id="palette-heading">A shared colour palette</Heading>
          <div className="colour-grid">
            {Object.entries(kitTheme.colours).map(([name, colour]) => (
              <ColourSwatch key={name} name={name} colour={colour} />
            ))}
          </div>
        </section>
        <section className="library-section extension-guide">
          <Heading>Ready to grow with your ideas</Heading>
          <Text tone="muted">
            Ask for a new part or screen by name. New pieces go into this
            library, appear in the catalog, and can be composed into either
            video format.
          </Text>
          <div className="library-control-grid">
            <div>
              <strong>Shared video elements</strong>
              <p>
                ReelScene · ReelStage · SceneDetail · Subtitle · VideoPreview ·
                PreviewBoundary
              </p>
            </div>
            <div>
              <strong>One source of truth</strong>
              <p>
                Models live in components/library/three. Controls live in
                components/library/ui. Theme values and the component catalog
                live beside them.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <span>JUNIBOT · REUSABLE CREATIVE KIT</span>
        <span>Designed for the next thing you want to build</span>
      </footer>
    </div>
  );
}
