import { defineConfig, fontProviders } from 'astro/config';

// Static output for GitHub Pages, served from the custom domain urvil.dev
// (public/CNAME). The domain is the site root, so no `base` is needed.
export default defineConfig({
    site: 'https://urvil.dev',
    output: 'static',
    build: {
        inlineStylesheets: 'always'
    },
    compressHTML: true,
    // Downloaded from Google Fonts at build time and served from urvil.dev,
    // with metric-matched fallbacks so the swap does not shift the layout.
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'Bricolage Grotesque',
            cssVariable: '--font-display',
            weights: ['300 800'],
            subsets: ['latin'],
            fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
            options: { experimental: { variableAxis: { opsz: [['12', '96']] } } }
        },
        {
            provider: fontProviders.google(),
            name: 'Onest',
            cssVariable: '--font-body',
            weights: [400, 500, 600],
            subsets: ['latin'],
            fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif']
        },
        {
            provider: fontProviders.google(),
            name: 'Geist Mono',
            cssVariable: '--font-mono',
            weights: [400, 500],
            subsets: ['latin'],
            fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
        }
    ]
});
