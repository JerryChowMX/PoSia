# Asset Management: Cloudflare R2

We use **Cloudflare R2** for storing and serving static assets (images, videos, documents). This avoids bloating our git repository and provides a scalable, low-cost CDN.

## 1. Setup (One Time)

1.  Go to the **Cloudflare Dashboard** > **R2**.
2.  Click **"Create Bucket"**.
3.  Name it: `posia-assets` (or similar).
4.  **Settings** > **Public Access**:
    *   Enable "R2.dev subdomain" (easiest, gives you `https://pub-xyz.r2.dev`).
    *   OR connect a Custom Domain (e.g., `assets.posia.com`).

## 2. How to Upload

### Method A: Cloudflare Dashboard (Easiest)
1.  Navigate to your `posia-assets` bucket in Cloudflare.
2.  Click **"Upload"**.
3.  Drag & drop your files (images, logos, etc.).
4.  Click on a file to get its **Public URL**.

### Method B: Drag & Drop Tools
Tools like [S3 Drive](https://nperovic.com/s3drive) or [CyberDuck](https://cyberduck.io/) can connect to R2 (using S3 API compatibility) to let you manage files like a folder on your desktop.

## 3. Usage in Code

Once uploaded, use the Public URL in your Next.js components:

```tsx
import Image from 'next/image';

// Use the full URL
<Image 
  src="https://pub-133bca7682d4441786bb0c9805fab9e7.r2.dev/my-hero-image.jpg" 
  alt="Hero Background" 
  width={1920} 
  height={1080} 
/>
```

## 4. Configuration

If you change your R2 domain, remember to update `next.config.mjs`:

```js
images: {
    remotePatterns: [
        {
            protocol: 'https',
            hostname: 'pub-133bca7682d4441786bb0c9805fab9e7.r2.dev', // Current R2 domain
        },
    ],
},
```
