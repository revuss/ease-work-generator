export function ColourSwatch({
  name,
  colour,
}: {
  name: string;
  colour: string;
}) {
  return (
    <div className="colour-swatch">
      <span style={{ backgroundColor: colour }} />
      <strong>{name}</strong>
      <code>{colour}</code>
    </div>
  );
}
