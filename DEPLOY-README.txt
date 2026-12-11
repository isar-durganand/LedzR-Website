LedzR Website & Direct APK Deployment Guide
===========================================

WHAT'S INSIDE THIS ZIP (~2.2 MB)
- index.html            -> Flagship landing page with Quick Shake-to-Add spotlight & all 12 real screenshots
- features.html         -> Interactive feature deep-dive with visual walkthroughs & lightbox
- download.html         -> Direct Android APK download page, SHA-256 checksum & install steps
- privacy.html          -> Privacy Policy (Google Auth Branding & Limited Use compliant)
- terms.html            -> Terms of Service
- contact.html          -> Support email composer & FAQ accordion
- 404.html              -> Custom 404 page
- manifest.webmanifest  -> Web manifest using official LedzR icons
- assets/brand/         -> Official LedzR logos + google-oauth-logo-120.png (exact 120x120)
- assets/screenshots/   -> All 12 new real Android screenshots of LedzR (web-optimized Retina JPG)

ADDING THE SIGNED APK FOR DIRECT WEBSITE DOWNLOAD
Because the signed Android APK is ~58 MB (exceeding AI Studio's per-file sync cap for zip files), add it right before deploying:
1. Export your signed APK from AI Studio (Settings menu -> Generate APK), or grab `app/build/outputs/apk/release/app-release.apk`.
2. Rename it to `ledzr-v1.0.3.apk` and drop it right next to `index.html` before deploying.
   - All download buttons on `index.html`, `features.html`, and `download.html` are ALREADY wired to `./ledzr-v1.0.3.apk`!

RECOMMENDED FREE HOSTING
1. GitHub Pages (Free, up to 100 MB per file — supports `ledzr-v1.0.3.apk` directly):
   - Create a public GitHub repository named `ledzr` (or `<username>.github.io`).
   - Upload all unzipped files + `ledzr-v1.0.3.apk` to the root of `main`.
   - Go to Settings -> Pages -> Source: Deploy from branch `main` (/root).
   - Live at `https://<username>.github.io/ledzr/`.

2. Netlify Drop (Free drag-and-drop):
   - Visit https://app.netlify.com/drop
   - Drag and drop the unzipped folder containing `index.html` and `ledzr-v1.0.3.apk`.

3. Cloudflare Pages (25 MiB per-file limit):
   - Host `ledzr-v1.0.3.apk` on a free GitHub Release and replace `./ledzr-v1.0.3.apk` in `index.html`, `features.html`, and `download.html` with your GitHub Release download URL before uploading the folder to Cloudflare Pages.

GOOGLE CLOUD CONSOLE -> GOOGLE AUTH PLATFORM -> BRANDING
Use these exact values once your site is live:
- App name:                 LedzR
- User support email:       isardurganand@gmail.com
- App logo:                 Upload `assets/brand/google-oauth-logo-120.png` (exact 120x120 PNG)
- Application home page:    https://<your-live-site>/
- Privacy policy link:      https://<your-live-site>/privacy.html
- Terms of service link:    https://<your-live-site>/terms.html
- Developer contact email:  isardurganand@gmail.com

Then open Google Auth Platform -> Audience -> click "Publish App" so public users can sign in for Google Drive Backup.
