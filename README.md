# Inkfold Works website

The marketing site for [inkfoldworks.com](https://inkfoldworks.com). Built with Astro, TypeScript, Tailwind CSS, GSAP and Lenis. It builds to plain static files, so any static host can run it.

## Run it

You need Node 22.12 or newer.

```bash
npm install
npm run dev        # work on it at http://localhost:4321
npm run build      # type-check and build into dist/
npm run preview    # look at the built version
```

## Edit it

| To change | Open |
|---|---|
| Prices, packages and what they include | `src/config/pricing.ts` |
| Services, timelines and questions | `src/config/content.ts` |
| Work section projects | `src/config/projects.ts` |
| Name, email, Instagram, menu, page title | `src/config/site.ts` |
| Privacy page | `src/pages/privacy.astro` |
| Colours and fonts | top of `src/styles/global.css` |

Section headings and the hero text are in the matching file in `src/components`.

Prices feed the pricing section, the budget list in the form and the data for search engines, so you change each number once.

**Search the project for `CHECK` before launch.** It marks promises to customers that were drafted for you.

### Add a real project

1. Put a tall screenshot in `public/work`, about 800 x 1400 px, as WebP.
2. Replace a sample in `src/config/projects.ts`. The top of that file shows the format.

When the last sample is gone, the line saying the designs are samples disappears by itself.

## Connect the contact form

1. At [web3forms.com](https://web3forms.com), create a form with hello@inkfoldworks.com and verify that address. You get an access key.
2. Copy `.env.example` to `.env.production` and paste the key in.
3. Deploy, then send yourself a message from the live site.

The key is public by design: it can only be used to send messages to your inbox. The free plan covers 250 messages a month.

Web3Forms keeps a copy of each message for three years unless you choose a shorter time in the form's settings. The privacy page says copies are kept "for a limited time", so pick a period you are happy with.

Until the key is set, the form tells visitors it is not connected and gives them your email address.

## Deploy

Netlify is the simplest fit here: its free plan allows commercial sites, and connecting the domain takes two DNS records.

1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new project**, then import the repository. `netlify.toml` already holds the build settings.
3. Deploy. The form key comes with the project, from `.env.production`.
4. Send yourself a message from the live form.

The free plan has 300 credits a month. A production deploy uses 15, so group your edits rather than pushing each one. Netlify may also add a "Powered by Netlify" badge to new sites on the free plan. Check the live site, and its project settings, for it.

### Point inkfoldworks.com at it

> **Your email runs on this domain. Never edit or delete these records:**
> - every **MX** record
> - the **TXT** record that starts with `v=spf1` (SPF)
> - the record at `google._domainkey` (DKIM)
> - the **TXT** record at `_dmarc` (DMARC)
> - any **TXT** record that starts with `google-site-verification`
>
> Also never change the **nameservers**. That replaces every record at once, and email stops until all of them are rebuilt.

1. In Netlify, open **Domain management** and add `inkfoldworks.com`. Netlify adds `www` as well. If it offers Netlify DNS, choose external DNS instead, because Netlify DNS means changing nameservers.
2. Take a screenshot of all your current DNS records, as a backup.
3. Where your DNS is managed, set these two records:

   | Type | Host | Value |
   |---|---|---|
   | A | `@` | `75.2.60.5` |
   | CNAME | `www` | `your-project-name.netlify.app` |

   If your DNS provider supports ALIAS, ANAME or a flattened CNAME at the root, Netlify prefers that instead of the A record, with the value `apex-loadbalancer.netlify.com`.
4. If a parking page already uses an A or AAAA record at `@`, or any record at `www`, replace only those.
5. Compare the values with the ones Netlify shows you. If they differ, use Netlify's.
6. Wait. It can take up to a day. Netlify then adds HTTPS by itself.
7. In Netlify, set `inkfoldworks.com` as the primary domain, so `www` redirects to it.
8. Send an email to and from hello@inkfoldworks.com to confirm mail still works.

### Other hosts

- **Vercel:** import the repository, framework Astro. Add the domain in the project's settings and use the A and CNAME values it shows. The free Hobby plan is for personal, non-commercial use, so a studio site needs Pro.
- **Cloudflare Pages:** build command `npm run build`, output `dist`. The root domain only works if you move your nameservers to Cloudflare, which means recreating every mail record above first.

## How it is put together

- `src/components`: one file per section, with its own styles.
- `src/scripts`: motion, one file per feature. `motion.ts` starts them.
- `src/components/LogoSprite.astro`: the logo in layers. `Intro.astro` animates them.
- Adding the class `motion` to `<html>` turns on the animated layouts. People who ask for reduced motion, or have no JavaScript, get a complete still version and never download GSAP.
- Scroll effects move only `transform` and `opacity`. The line drawing in the intro and in the sketch is the one exception.

### Tools

```bash
npm run images         # rebuild favicons and the share image from the logo
npm run check:pages    # overflow, touch targets, accessibility at nine sizes (run preview first)
npm run shots -- work --sel "#work" --w 390x844,1280x800
python3 tools/build-fonts.py    # rebuild the trimmed fonts
```

`images`, `check:pages` and `shots` use Playwright. Run `npx playwright install chromium` once, or set `CHROME` to the path of an installed Chrome.

The trimmed fonts hold English letters, numbers and common punctuation. If you need accented letters, add them to `LATIN` in `tools/build-fonts.py` and run it again.

### About the npm audit warning

`npm install` reports a few warnings in `svgo`, a tool Astro uses while building. None of it is in the published site. Do not run `npm audit fix --force`: it would install an old Astro and break the build. A later `npm update` should clear it.

## Licences

Fraunces and Manrope: SIL Open Font License. Lenis: MIT. GSAP: its standard no-charge licence.
