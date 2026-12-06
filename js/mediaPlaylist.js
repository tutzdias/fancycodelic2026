/**
 * MEDIA PLAYLIST
 * ─────────────────────────────────────────────────────────────
 * Drop your files into the `media/` folder next to index.html,
 * then add entries here following the examples below.
 *
 * type: 'image' → displayed for IMAGE_DURATION ms, then advances
 * type: 'video' → plays to natural end (muted), then advances
 *
 * Supported formats:
 *   Images: jpg, jpeg, png, webp
 *   Videos: mp4, webm, mov
 */

// How long (ms) to show each still image before advancing
const IMAGE_DURATION = 5000;

const mediaPlaylist = [
  { type: 'image', src: 'media/51 (148).jpg' },
  { type: 'image', src: 'media/Portrait-of-a-Lady-on-Fire-041.jpg' },
  { type: 'image', src: 'media/estrada perdida.jpg' },
  { type: 'video', src: 'media/creed.mp4' },

  // ── add more entries here, e.g.: ──────────────────────────
  // { type: 'image', src: 'media/your-photo.jpg' },
  // { type: 'video', src: 'media/your-clip.mp4'  },
];
