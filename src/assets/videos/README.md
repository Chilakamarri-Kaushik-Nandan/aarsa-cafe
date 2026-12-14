# Hero Background Video Replacement Path

No licensed `.mp4` / `.webm` coffee-making video was included in the workspace.
The homepage Hero (`src/pages/Home.jsx`) currently renders a multi-layered animated cinematic espresso motion backdrop (`CinematicHeroBackdrop`) using local editorial photography, Ken Burns motion, and ambient rising steam particles.

## How to plug in your licensed video:
1. Place a compressed, web-optimized video at:
   `src/assets/videos/aarsa-hero.mp4` (recommended: 1080p H.264, muted, <= 8MB)
2. Optionally set `VITE_HERO_VIDEO_URL` in `.env` or import the local file in `src/pages/Home.jsx` and pass it to the `videoSrc` prop of `<CinematicHeroBackdrop videoSrc={...} />`.
