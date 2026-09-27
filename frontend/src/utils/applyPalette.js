import { palettes } from './palettes.js';

/**
 * Picks a random palette once per session and injects all its
 * CSS custom properties onto :root. Called in main.jsx before render.
 *
 * Also exposes the active palette's swatch array so components
 * (like BoardForm color picker) can read the current family colors.
 */

let activePalette = null;

export function applyRandomPalette() {
  const palette = palettes[Math.floor(Math.random() * palettes.length)];
  activePalette = palette;

  const root = document.documentElement;
  Object.entries(palette).forEach(([key, value]) => {
    if (key !== 'name') {
      root.style.setProperty(key, value);
    }
  });

  // Stamp palette name on <html> for DevTools debugging
  root.setAttribute('data-palette', palette.name);

  console.info(`[palette] ${palette.name} 🎨`);
  return palette.name;
}

/**
 * Returns the 5 swatch hex values of the currently active palette.
 * Used by BoardForm to populate the color picker with palette-matched colors.
 */
export function getActiveSwatches() {
  if (!activePalette) return ['#0079BF'];
  return [
    activePalette['--swatch-1'],
    activePalette['--swatch-2'],
    activePalette['--swatch-3'],
    activePalette['--swatch-4'],
    activePalette['--swatch-5'],
  ];
}
