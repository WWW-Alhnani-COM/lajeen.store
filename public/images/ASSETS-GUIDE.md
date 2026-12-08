# LAJEEN STORE — Brand image assets

Upload the following image files manually. Keep the filenames and paths exactly as written; the storefront and metadata already reference them.

## Required images

| File path | Filename | Purpose | Recommended specifications |
|---|---|---|---|
| `public/images/brand/lajeen-logo.png` | `lajeen-logo.png` | Header and footer logo | PNG with transparent background; horizontal layout; preferably 600×200 px or larger |
| `public/images/brand/lajeen-favicon.png` | `lajeen-favicon.png` | Browser tab icon and Apple touch icon | PNG; square; 512×512 px; logo symbol centered with safe padding |
| `public/images/og/lajeen-store-og.jpg` | `lajeen-store-og.jpg` | WhatsApp, Facebook and social link preview | JPEG; exactly 1200×630 px; include brand name and concise tagline; keep important content away from edges |

## Upload locations

- Logo and favicon: `public/images/brand/`
- Social preview artwork: `public/images/og/`

The `public` directory is served from the website root. For example, `public/images/brand/lajeen-logo.png` is available at `/images/brand/lajeen-logo.png`.

## Social preview design notes

Use the LAJEEN STORE identity: dark background (#090510), gold (#F5B82E / #D4AF37), and purple (#3B1C6E). The social image should be a single flattened JPG, not a transparent PNG. Ensure Arabic text is legible at mobile preview size.

## Important

- Do not rename the files unless the matching references in `index.html` and `src/App.tsx` are also updated.
- After uploading, deploy the updated branch.
- WhatsApp and some social platforms cache link previews. After the image is live, use the platform's link-preview debugger or wait for its cache to refresh before judging the result.
- The canonical and social URLs currently point to the Render prototype URL. Replace them with the final custom domain when one is configured.
