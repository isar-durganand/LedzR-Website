LedzR Website Deployment & Google OAuth Branding Guide
======================================================

WHAT'S INSIDE THIS ZIP
- index.html          -> Flagship landing page with real app screenshots
- features.html       -> Interactive feature deep-dive page
- download.html       -> Android APK download & install guide
- privacy.html        -> Privacy Policy (ready for Google Auth Branding & Limited Use)
- terms.html          -> Terms of Service
- contact.html        -> Support email form & FAQ accordion
- 404.html            -> Custom 404 page
- manifest.webmanifest -> PWA manifest using LedzR icons
- assets/brand/       -> Official LedzR logos + google-oauth-logo-120.png (exact 120x120)
- assets/screenshots/ -> Real Android screenshots of LedzR

OPTION A: FREE DEPLOY ON CLOUDFLARE PAGES / NETLIFY (FASTEST - 30 SECONDS)
1. Go to https://pages.cloudflare.com or https://app.netlify.com/drop
2. Drag and drop the unzipped folder (containing index.html).
3. You immediately get a free HTTPS URL (e.g., https://ledzr.pages.dev).

OPTION B: FREE DEPLOY ON GITHUB PAGES
1. Create a public GitHub repository named `ledzr` (or `<username>.github.io`).
2. Upload all files from this ZIP to the root of the `main` branch.
3. Go to Repository Settings -> Pages -> Source: Deploy from branch `main` (/root).
4. Your site will be live at https://<username>.github.io/ledzr/

ADDING YOUR APK DOWNLOAD LINK
1. Export your signed release APK from Android Studio / AI Studio.
2. Upload it to a GitHub Release (or place it alongside index.html as `ledzr-v1.0.3.apk`).
3. If using GitHub Releases, update the download href in `download.html` to your release APK URL.

GOOGLE CLOUD CONSOLE -> GOOGLE AUTH PLATFORM -> BRANDING
Use these exact values once deployed:
- App name:                 LedzR
- User support email:       isardurganand@gmail.com
- App logo:                 Upload `assets/brand/google-oauth-logo-120.png` (exact 120x120 PNG)
- Application home page:    https://<your-live-site>/
- Privacy policy link:      https://<your-live-site>/privacy.html
- Terms of service link:    https://<your-live-site>/terms.html
- Developer contact email:  isardurganand@gmail.com

Then open Google Auth Platform -> Audience -> click "Publish App" so public users can sign in for Google Drive Backup.
