/**
 * Curated aesthetic color palettes.
 *
 * Each palette is a FULL COLOR FAMILY — all values are shades of the same hue.
 * --swatch-1 through --swatch-5 go from darkest → lightest within the family.
 * Different UI elements use different swatches so the whole page feels cohesive
 * yet visually rich, not flat.
 *
 * On every reload, one palette is randomly chosen and injected onto :root.
 */

export const palettes = [
  {
    name: 'midnight',
    // === Indigo / Violet family ===
    '--swatch-1': '#2D1B8E',  // darkest — deepest indigo
    '--swatch-2': '#4C38C9',  // dark purple
    '--swatch-3': '#7C6AF7',  // primary violet (buttons, accents)
    '--swatch-4': '#A99BFA',  // medium lavender
    '--swatch-5': '#DDD8FE',  // lightest lilac

    '--primary':        '#7C6AF7',
    '--primary-dark':   '#4C38C9',
    '--primary-light':  '#2A2450',

    '--bg':             '#0D0D1C',  // near-black indigo
    '--surface':        '#161628',
    '--surface-raised': '#1E1E38',
    '--accent':         '#A99BFA',
    '--border':         '#2E2E52',
    '--text':           '#EEEEFF',
    '--text-subtle':    '#B8B8E0',
    '--text-muted':     '#8080B8',
    '--overlay':        'rgba(0, 0, 12, 0.80)',
    '--shadow-color':   'rgba(0, 0, 0, 0.50)',
  },
  {
    name: 'sunset',
    // === Coral / Orange / Amber family ===
    '--swatch-1': '#A83210',  // darkest — burnt sienna
    '--swatch-2': '#D44D27',  // dark coral
    '--swatch-3': '#F4623A',  // primary coral (buttons)
    '--swatch-4': '#F5943E',  // warm orange
    '--swatch-5': '#FFCB6B',  // light amber

    '--primary':        '#F4623A',
    '--primary-dark':   '#D44D27',
    '--primary-light':  '#FEF0EC',

    '--bg':             '#FFF8F5',
    '--surface':        '#FFFFFF',
    '--surface-raised': '#FFF2EA',
    '--accent':         '#F5943E',
    '--border':         '#F4D0BE',
    '--text':           '#2D1B14',
    '--text-subtle':    '#5A3020',
    '--text-muted':     '#8C5840',
    '--overlay':        'rgba(45, 27, 20, 0.65)',
    '--shadow-color':   'rgba(200, 70, 30, 0.16)',
  },
  {
    name: 'forest',
    // === Sage / Moss / Olive family ===
    '--swatch-1': '#183D28',  // darkest — deep forest
    '--swatch-2': '#2A5E43',  // dark moss
    '--swatch-3': '#3A7D5C',  // primary sage (buttons)
    '--swatch-4': '#6AAF89',  // medium green
    '--swatch-5': '#AEDABF',  // light mint

    '--primary':        '#3A7D5C',
    '--primary-dark':   '#2A5E43',
    '--primary-light':  '#E4F5EC',

    '--bg':             '#F4F2ED',
    '--surface':        '#FDFCF9',
    '--surface-raised': '#EDE9E2',
    '--accent':         '#6AAF89',
    '--border':         '#C8C5B8',
    '--text':           '#1A2620',
    '--text-subtle':    '#3D5444',
    '--text-muted':     '#627A6C',
    '--overlay':        'rgba(24, 61, 40, 0.65)',
    '--shadow-color':   'rgba(40, 100, 70, 0.14)',
  },
  {
    name: 'ocean',
    // === Teal / Cyan / Aqua family ===
    '--swatch-1': '#063E4A',  // darkest — deep navy teal
    '--swatch-2': '#0A6A7E',  // dark teal
    '--swatch-3': '#0E9DAF',  // primary teal (buttons)
    '--swatch-4': '#3BBDCE',  // medium cyan
    '--swatch-5': '#8EE2ED',  // light aqua

    '--primary':        '#0E9DAF',
    '--primary-dark':   '#0A6A7E',
    '--primary-light':  '#DAFAFE',

    '--bg':             '#EFF7F9',
    '--surface':        '#FFFFFF',
    '--surface-raised': '#E4F3F7',
    '--accent':         '#3BBDCE',
    '--border':         '#B8DCE4',
    '--text':           '#082530',
    '--text-subtle':    '#164D5E',
    '--text-muted':     '#3E7888',
    '--overlay':        'rgba(6, 37, 46, 0.65)',
    '--shadow-color':   'rgba(10, 120, 140, 0.15)',
  },
  {
    name: 'rose',
    // === Mauve / Blush / Wine family ===
    '--swatch-1': '#5C1535',  // darkest — deep wine
    '--swatch-2': '#8F3A5E',  // dark rose
    '--swatch-3': '#B5547A',  // primary mauve (buttons)
    '--swatch-4': '#D4849E',  // medium blush
    '--swatch-5': '#F0C0D0',  // light petal

    '--primary':        '#B5547A',
    '--primary-dark':   '#8F3A5E',
    '--primary-light':  '#FAF0F5',

    '--bg':             '#FDF5F8',
    '--surface':        '#FFFFFF',
    '--surface-raised': '#F7ECF2',
    '--accent':         '#D4849E',
    '--border':         '#EAC8D8',
    '--text':           '#280E1E',
    '--text-subtle':    '#582840',
    '--text-muted':     '#885060',
    '--overlay':        'rgba(40, 14, 30, 0.65)',
    '--shadow-color':   'rgba(160, 60, 100, 0.15)',
  },
  {
    name: 'cyber',
    // === Magenta / Purple / Electric family ===
    '--swatch-1': '#5E007A',  // darkest — deep violet
    '--swatch-2': '#9800C4',  // dark magenta
    '--swatch-3': '#E040FB',  // primary electric (buttons)
    '--swatch-4': '#00CCDF',  // cyan accent
    '--swatch-5': '#80F0FF',  // light neon aqua

    '--primary':        '#E040FB',
    '--primary-dark':   '#9800C4',
    '--primary-light':  '#28003A',

    '--bg':             '#0A0A10',
    '--surface':        '#14141E',
    '--surface-raised': '#1C1C28',
    '--accent':         '#00CCDF',
    '--border':         '#28283C',
    '--text':           '#F2F0FF',
    '--text-subtle':    '#C0BEFF',
    '--text-muted':     '#8880B8',
    '--overlay':        'rgba(0, 0, 0, 0.85)',
    '--shadow-color':   'rgba(180, 30, 240, 0.25)',
  },
];
