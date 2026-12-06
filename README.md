# fancycodelic birthday — site

## Quick start

Open `index.html` in a browser. No build step required.

> For media/video to load correctly, serve from a local server rather than opening as `file://`:
> ```
> cd "Site Aniversário/site"
> python3 -m http.server 8080
> # then open http://localhost:8080
> ```

---

## Font files

Fonts are read from `fonts/` (symlinked to `../Fonts/`).

| Family | Usage | File(s) |
|--------|-------|---------|
| **Remboy** | `fancycodelic`, `fancy`, `codelic`, `birthday`, `12` | `fonts/remboy/RemboyRegular.ttf` |
| **HK Grotesk Wide** | `TUTZ32`, `YAS28`, `12/12`, addresses | `fonts/HKGroteskWide_2020D/HKGroteskWide-*.otf` |

If you move the site folder, re-create the symlink:
```
ln -sf ../Fonts fonts
ln -sf ../media-bg media
```

---

## Media playlist

Edit `js/mediaPlaylist.js` to add or reorder items:

```js
const mediaPlaylist = [
  { type: 'image', src: 'media/your-photo.jpg' },
  { type: 'video', src: 'media/your-clip.mp4'  },
];
```

- **Images** (`jpg`, `jpeg`, `png`, `webp`) — displayed for `IMAGE_DURATION` ms (default 5 s)
- **Videos** (`mp4`, `webm`, `mov`) — played muted to natural end, then next item

Change the image hold time at the top of the same file:
```js
const IMAGE_DURATION = 5000; // milliseconds
```

---

## Event details (edit in index.html)

| Field | Location |
|-------|----------|
| Date `12/12` | `#mobile-home .mh-pill` and `#desktop-info .di-top/.di-bottom` |
| Address | `#desktop-info .di-center` and `#mobile-info .mi-pill` |
| Names `TUTZ32` / `YAS28` | `#desktop-home .dh-left/.dh-right` and `#mobile-home .mh-bottom` |

---

## Interaction

- **Click / tap anywhere** → toggles between Home and Info
- Background media keeps playing through state changes
- Touch double-tap zoom is suppressed on mobile
