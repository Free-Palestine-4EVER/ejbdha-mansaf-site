// Astro's image cache (node_modules/.astro) can report "reused cache entry" while
// failing to emit the file into dist/, which ships HTML pointing at 404 images.
// Building from a clean cache is the only reliable guard, and it costs ~1s here.
import { rmSync } from 'node:fs';
for (const dir of ['dist', '.astro', 'node_modules/.astro']) {
  rmSync(new URL('../' + dir, import.meta.url), { recursive: true, force: true });
}
