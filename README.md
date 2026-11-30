# Talentbridge — cinematic redesign (local)

Next.js 15 (App Router) + Tailwind 3 + GSAP/ScrollTrigger + Lenis + Framer Motion + lucide-react.
Not deployed. Run locally:

    npm install
    npm run dev      # http://localhost:3073
    npm run build && npm start

All copy lives in `src/lib/content.ts` and comes from the live talentbridge.co pages; nothing is invented.
Media in `public/` (city footage, aerials, logos) was pulled from talentbridge.co.

Routes: `/`, `/work`, `/work/[slug]`, `/practices`, `/practices/[slug]`, `/about`, `/regions`,
`/insights`, `/insights/institutional-ai`, `/careers`, `/contact`, `/privacy`, `/terms`.

Motion: Lenis smooth scroll, masked word reveals (`Words`), scroll fades (`Fade`), curtain page transitions
(`PageTransition`), custom cursor with `data-cursor="Label"`, magnetic buttons, pinned Biltflow case study,
hover-to-play video (`ProjectMedia`). All of it respects `prefers-reduced-motion`.
