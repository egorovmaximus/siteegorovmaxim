## Personal site

Minimal one-page personal site built with:

- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **Static export** for hosting on S3/CDN

Content is defined in `lib/siteconfig.ts` and rendered from there only.

## Development

- **Install dependencies**

```bash
npm install
```

- **Run dev server**

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Build and static export

First build the app:

```bash
npm run build
```

Then export a fully static version:

```bash
npm run export
```

The static site will be generated into the `out/` directory. You can upload the contents of `out/` to any static hosting (S3, CloudFront, CDN, static file server, etc.).

The Next.js config uses:

- **`output: "export"`** — static export mode
- **`images.unoptimized: true`** — no image optimization pipeline (safe for static hosting)

