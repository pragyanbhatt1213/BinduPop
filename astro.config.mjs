import { defineConfig } from 'astro/config';

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export default defineConfig({
  output: 'static',
  ...(vercelUrl ? { site: `https://${vercelUrl}` } : {}),
  devToolbar: {
    enabled: false,
  },
});
