# Production deployment checklist

## Before switching the domain

- Back up the current website and hosting configuration.
- Upload all HTML files plus `assets`, `css`, `js`, `locales`, `robots.txt`, `sitemap.xml`, and `site.webmanifest`.
- Upload `.htaccess` when the host uses Apache. For another server, reproduce its security headers, caching rules, and custom 404 route in that server's configuration.
- Confirm the production domain is `https://salvation-krd.com/` and that a valid TLS certificate is active before redirecting HTTP traffic.
- Point the domain only after the new files have been tested on the production host.

## Required checks

- Open Home, About, Services, and a nonexistent URL to confirm the custom 404 page.
- Test English, Kurdish, and Arabic on desktop and mobile.
- Run `node .\scripts\validate-locales.mjs` before uploading translator revisions.
- Submit the contact form and confirm it opens a prepared email to `info@salvation-secu.com`.
- Test the telephone and email links on a mobile phone.
- Confirm the hero video loads with sound muted and images load without mixed-content warnings.
- Confirm `https://salvation-krd.com/robots.txt` and `https://salvation-krd.com/sitemap.xml` are publicly accessible.
- Submit the sitemap in Google Search Console after launch.

## Content verification

- Verify the public phone number, email address, and Centro Tower address one final time.
- The supplied ISO certificate images show expiry dates in 2025. Replace them with renewed records before describing the certifications as currently active.
- Have native Kurdish and Arabic speakers approve the final public wording.

## After launch

- Check browser console and server logs for 404 or content-security-policy errors.
- Test social sharing previews for the Home, About, and Services URLs.
- Keep a copy of the approved source files separate from the live hosting account.
