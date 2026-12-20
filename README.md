# GM Group Transportation LLC site

Website for GM Group Transportation LLC, hosted on GitHub Pages.
Branding (company name, logo, brand blue #0090F0) applied 2026-12-20.

## Pages
index.html, services.html, network.html, about.html, request-a-quote.html,
service-full-truckload.html, service-less-than-truckload.html,
service-dedicated-transport.html, 404.html

## Run locally
    python3 -m http.server 8000
then open http://localhost:8000/

## Notes
- Built with Webflow; motion uses Webflow Interactions (IX3) with GSAP 3.15.0,
  ScrollTrigger and SplitText, plus native Rive (.riv) and Lottie (.lottie) elements.
- The quote form is visually intact but real submission is disabled in this static
  copy. Connect your own form backend (e.g. Formspree, Netlify Forms, your API)
  before launch.
- Analytics/review/tracker scripts and the Cloudflare Turnstile script were removed.
- Footer links to Style Guide / Instructions / Licenses / Changelog still point to
  the reference site; those pages were not copied.
- GitHub Pages: Settings -> Pages -> Deploy from a branch -> main -> / (root).
- Binary-asset note: this repository was pushed through a text-only connector, so
  images/fonts/Rive/Lottie files are embedded as data URIs in
  assets/js/embedded-assets-*.js chunks (and fonts inside the CSS). If you later push with
  git, you can replace that bundle with the real files under assets/ and remove
  the small swap script from each page.
- Legal: see LICENSES.md. Replace AI-generated photography and fictional content
  with your own before commercial launch.
