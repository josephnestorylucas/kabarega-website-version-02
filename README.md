# Kabarega Farm — Bootstrap build

A static Bootstrap 5.3 clone of the original React + Tailwind v4 app
(`../kabarega-website`). No build step, no dependencies to install.

```
kabarega-bootstrap/
├── index.html            # whole page (was src/app/App.tsx)
├── assets/
│   ├── css/style.css     # every Tailwind utility resolved to its computed value
│   ├── js/main.js        # the React hooks/handlers, as vanilla JS
│   └── img/              # the 12 images the original imported from src/imports
└── README.md
```

## Running it

Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
```

## What maps to what

| Original (React) | Here |
| --- | --- |
| `App.tsx` sections | one `<section>` each, same ids (`hero`, `about`, `services`, `gallery`, `why-us`, `contact`) |
| `useScrolled(60)` | scroll listener toggling `.is-scrolled` on `#siteNav` |
| `useInView(0.08)` + `<FadeIn>` | `IntersectionObserver` toggling `.is-visible` on `.kb-fade`; stagger via inline `transition-delay` |
| `useCountUp(…, 2000)` | `requestAnimationFrame` counter on `[data-count]`, fired at 0.2 threshold |
| `useState(menuOpen)` | `.kb-mobile-menu.is-open` + Menu/X icon swap |
| `useState(submitted)` | form hides, `#formSuccess` panel shows |
| `<ImageWithFallback>` | global `error` handler swapping in the same base64 placeholder |
| `lucide-react` icons | the same Lucide SVG paths, inlined |
| `theme.css` custom properties | `:root` `--kb-*` vars, plus `--bs-*` overrides so Bootstrap inherits the brand |

## Deliberate deviations

Four things differ from a literal transcription — all intentional:

1. **Breakpoints follow Tailwind's scale, not Bootstrap's.** The original's
   `sm`/`md`/`lg` are 640/768/1024; Bootstrap's are 576/768/992. Using
   Bootstrap's grid classes would have moved every layout change by 30–60px, so
   responsive layout lives in `style.css` at the original values. Bootstrap is
   still doing the work everywhere it doesn't fight that: reboot, containers,
   flex/position/spacing/display utilities, and the JS bundle.
2. **Icons are inlined Lucide SVGs, not Bootstrap Icons.** Bootstrap Icons has
   no `leaf` or `handshake` equivalent, and the rest differ in weight and
   corner radius. Inlining keeps them identical and drops a webfont request.
3. **`<meta name="robots" content="noindex, nofollow">` is gone.** That was a
   Figma-export artifact; leaving it in would keep the live site out of Google.
   Re-add it to `index.html` if this is only ever a staging build.
4. **`aria-label`s and `<label for>`/`id` pairs were added.** The original had
   unlabelled icon buttons and labels not bound to their inputs.

## Not carried over

The contact form still has no backend — it only swaps in the success panel,
exactly as the React version did. Point it at a real endpoint before launch.

Tailwind's `divide-x`/`divide-y` on the stats band is reproduced faithfully,
including the edge borders it produces in the 2-column mobile layout (see the
`.kb-stats-grid` rules). If those were unintentional in the original, that's the
one place to change.

The 47 unused shadcn/ui components in `src/app/components/ui/` were not ported —
`App.tsx` imports none of them.
