import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

// Local fonts are loaded through Remotion so captures wait for the same typeface as the app.
for (const weight of [400, 600, 700, 800]) {
  void loadFont({
    family: 'Nunito',
    weight: String(weight),
    url: staticFile(`fonts/nunito-${weight}.woff2`),
  });
}
