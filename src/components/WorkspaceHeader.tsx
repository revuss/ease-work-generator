export function WorkspaceHeader({
  active,
}: {
  active: 'instagram' | 'youtube' | 'components' | 'images';
}) {
  return (
    <header className="site-header">
      <a href="/instagram" className="brand">
        <span className="brand-mark">j.</span> Junibot
        <span className="brand-tag">CREATIVE KIT</span>
      </a>
      <nav className="format-nav" aria-label="Workspace">
        <a
          href="/instagram"
          aria-current={active === 'instagram' ? 'page' : undefined}
        >
          Instagram Reel <span>9:16</span>
        </a>
        <a
          href="/youtube"
          aria-current={active === 'youtube' ? 'page' : undefined}
        >
          YouTube Video <span>16:9</span>
        </a>
        <a
          href="/components"
          aria-current={active === 'components' ? 'page' : undefined}
        >
          Components
        </a>
        <a
          href="/images"
          aria-current={active === 'images' ? 'page' : undefined}
        >
          Images
        </a>
      </nav>
    </header>
  );
}
