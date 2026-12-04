# Junior Knows Fiji — Website Redesign

A premium, mobile-first redesign concept for **Fiji Local Taxi Tours & Transfers – Junior Knows Fiji**, a Nadi-based taxi tour and airport transfer service.

**Live demo:** https://YOUR-GITHUB-USERNAME.github.io/junior-knows-fiji/

> Concept redesign by **Web Work Media** (Rifat). This is a portfolio project, not the official Junior Knows Fiji website.

---

## Highlights

- **Cinematic hero:** a muted, looping background film at 1.25× speed, with soft fades so the text stays readable, and a rotating headline revealed letter by letter
- **3 pages:** Home, Services and Contact, plus a custom 404 page
- **Booking-first calls to action:** a quick-book bar in the hero, a full booking form, and click-to-call and email links on every page
- **"A day with Junior" slider:** a sample itinerary with autoplay, arrows, a counter and a progress bar
- **Real Google reviews:** 5.0 from 272 reviews, in a swipeable review slider
- **Premium motion:** scroll reveals, hover zoom, wave dividers. It all switches off for visitors who prefer reduced motion
- **One content column:** every section aligns to a 1344px container, so the layout lines up from 4K monitors down to phones
- **Accessible:** semantic HTML, skip link, labelled forms, keyboard-friendly sliders and menu, alt text on every image

## SEO & AI-search ready

- A unique title, meta description and canonical URL on every page
- Open Graph and Twitter cards, with a share image
- JSON-LD structured data for `TaxiService`/`LocalBusiness` (hours, phones, email, area served), `FAQPage`, `BreadcrumbList`, `ItemList` of services, and `ContactPage`
- An FAQ written in plain question-and-answer form, which AI assistants can quote directly
- `llms.txt`, a plain-language business summary for AI crawlers
- `sitemap.xml` and `robots.txt`
- Fast static pages: no frameworks, lazy-loaded images, compressed media

## Tech

Plain HTML, CSS and vanilla JavaScript. There is no build step and no dependencies. Fonts are Manrope and Instrument Serif from Google Fonts.

```
├── index.html            Home
├── services.html         Services
├── contact.html          Contact & booking
├── 404.html              Not-found page
├── assets/
│   ├── css/style.css     Design system + layout
│   ├── js/main.js        Menu, hero video, sliders, reveals, booking form
│   ├── img/              Optimised photos, favicon, share image
│   └── video/            Fallback hero video (muted loop)
├── robots.txt
├── sitemap.xml
├── llms.txt
└── .nojekyll
```

## Deploy on GitHub Pages

1. Create a public repository named `junior-knows-fiji`.
2. Upload **everything inside this folder** to the root of the repo, including `.nojekyll`.
3. Go to **Settings → Pages**. Under **Build and deployment**, pick **Deploy from a branch**, then select `main` and `/ (root)`, and click **Save**.
4. Find and replace `YOUR-GITHUB-USERNAME` with your GitHub username in every file, so the canonical links, share images, sitemap and llms.txt point to the right place.
5. If you use a different repository name, also update `<base href="/junior-knows-fiji/">` in `404.html`.

## Before it becomes the official website

- Remove `<meta name="robots" content="noindex, follow">` from the three pages. It's there so this concept doesn't compete with the client's real site in Google.
- Remove the "Concept redesign…" line from the footer.
- **Booking form:** it currently opens the visitor's email app with all the details filled in, which works on any static host. To receive submissions directly instead, connect a form service such as Formspree or FormSubmit.
- **Hero film:** the background film is Tourism Fiji's official promotional video, embedded through YouTube's player. For a fully branded site, swap it for your own footage. Change `data-video` in `index.html`, or keep only the local MP4 fallback.
- Add the client's social profiles to `sameAs` in the JSON-LD.

## Credits

Design & development: **Web Work Media** — Rifat
Reviews: Google Business Profile of Junior Knows Fiji (excerpts quoted as written)
Hero film: "Fiji. Where happiness comes naturally." by Tourism Fiji, embedded through YouTube
