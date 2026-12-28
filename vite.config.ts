import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The only host-specific value. Link previews need an absolute URL, so
// index.html uses it for the canonical and Open Graph tags. No trailing slash.
process.env.VITE_SITE_URL ??= 'https://hansnu.github.io/porto-site'

export default defineConfig({
  base: './', // relative asset paths, so dist/ works on any host or subfolder
  plugins: [react(), tailwindcss()],
})
