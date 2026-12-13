DHIKR JUMP PWA FILES

Upload the ENTIRE dhikr-jump folder into the ROOT of your existing GitHub repository (the same level as your homepage index.html).

Expected repository structure:
  index.html                 (your existing Salam Khan homepage)
  salam-portrait.png         (your existing homepage image)
  dhikr-jump/
    index.html
    manifest.webmanifest
    sw.js
    icons/
      icon-192.png
      icon-512.png
      icon-512-maskable.png

After committing, Cloudflare Pages will redeploy automatically.
App URL: https://YOUR-DOMAIN/dhikr-jump/

NOTE ABOUT OFFLINE MODE:
The game uses Three.js from cdnjs. The service worker attempts to cache that library on first install while online. Open the app once with internet before testing offline. If the CDN cannot be reached during installation, the app shell can install but the 3D game needs internet until Three.js has been fetched and cached.
