<div align="center">

# RP11.

**Personal portfolio of Rodrigo Ponce — Frontend Developer**

Minimal, futuristic and bilingual (EN / ES). Built with the latest Next.js App Router.

<!-- TODO: replace with the production URL after deploying -->
🔗 **Live site:** _coming soon_ &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/rodrigo-m-ponce/) &nbsp;·&nbsp; [npm package](https://www.npmjs.com/package/rp11-id-generator)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232a?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)

<br />

![Portfolio hero section](docs/preview-hero.png)

</div>

---

## ✨ Highlights

- **Bilingual by design** — `/en` and `/es` routes, both statically pre-rendered. Visitors are redirected to their browser's language, and their choice in the switcher is remembered with a cookie.
- **Server-first** — every section is a React Server Component. The only Client Components are the language switcher and the mobile menu.
- **Type-safe content** — all copy lives in two typed dictionaries. If a translation is missing, **the build fails**.
- **Thoughtful motion** — sliding language pill, content fade on language change, animated `<details>` accordion, orbiting portrait ring. Everything respects `prefers-reduced-motion`.
- **Accessible** — semantic HTML, native `<details>`/`<summary>` for the experience list, keyboard-friendly menu (Escape to close, `aria-expanded`), localized `alt` texts and `lang` attribute.
- **Responsive** — full-screen mobile menu, layouts tuned from 390px phones to wide desktops.
- **Optimized assets** — `next/image` with blur placeholders, `next/font` for Geist, localized metadata with `hreflang` alternates.

## 📸 Preview

<table>
  <tr>
    <td width="68%"><img src="docs/preview-projects.png" alt="Projects section with the featured npm package" /></td>
    <td width="16%"><img src="docs/preview-mobile.png" alt="Mobile view in Spanish" /></td>
    <td width="16%"><img src="docs/preview-mobile-menu.png" alt="Mobile menu open" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Featured project · desktop</sub></td>
    <td align="center"><sub>Mobile · ES</sub></td>
    <td align="center"><sub>Mobile menu</sub></td>
  </tr>
</table>

## 🧱 Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components, Turbopack) |
| UI | [React 19](https://react.dev), [Tailwind CSS 4](https://tailwindcss.com), [React Icons](https://react-icons.github.io/react-icons/) |
| Language | TypeScript (strict) |
| i18n | Native Next.js routing: `proxy.ts` + `next/root-params` + typed dictionaries (no external library) |
| Quality | ESLint (`eslint-config-next`) |

## 🗂️ Project structure

```text
.
├── app/
│   ├── [lang]/                 # Every route lives under the locale segment
│   │   ├── layout.tsx          # Root layout: <html lang>, fonts, localized metadata
│   │   ├── page.tsx            # Home page (all sections)
│   │   ├── not-found.tsx       # Localized 404
│   │   └── [...rest]/page.tsx  # Sends unknown paths to the localized 404
│   └── globals.css             # Design tokens (colors, spacing) + animations
├── components/
│   ├── layout/                 # Navbar (language switcher, mobile menu), Footer
│   ├── sections/               # Hero, Experience, Projects, About, Contact
│   │   └── */*.data.ts         # Non-translatable data: URLs, dates, tech stacks, images
│   └── ui/                     # Small shared pieces (SectionHeader, Tag)
├── i18n/
│   ├── config.ts               # Supported locales, default locale, cookie name
│   ├── dictionaries/           # en.ts (source of truth) and es.ts (typed against it)
│   └── getDictionary.ts        # Reads the current locale via next/root-params
├── public/                     # Portrait, project screenshots, CVs (EN / ES)
└── proxy.ts                    # Redirects "/" to /en or /es (cookie → Accept-Language → default)
```

## 🚀 Getting started

**Requirements:** Node.js 20.9 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/en` or `/es` depending on your browser language.

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build (pre-renders `/en` and `/es`) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## ✏️ Editing content

Content and code are separated, so updating the portfolio rarely means touching a component:

| To change… | Edit |
| --- | --- |
| Any text (both languages) | `i18n/dictionaries/en.ts` and `i18n/dictionaries/es.ts` |
| Jobs: company, dates, stack | `components/sections/Experience/experience.data.ts` |
| Projects: links, stack, screenshots | `components/sections/Projects/projects.data.ts` |
| Email and social links | `components/sections/Contact/contact.data.ts` |
| Colors and spacing | Design tokens at the top of `app/globals.css` |

Adding a new job or project is a two-step change: add the entry to the `*.data.ts` file, then add its text to **both** dictionaries — TypeScript will point out anything missing.

## 📬 Contact

**Rodrigo Ponce** — Frontend Developer based in Buenos Aires, Argentina.

- LinkedIn: [rodrigo-m-ponce](https://www.linkedin.com/in/rodrigo-m-ponce/)
- GitHub: [@rockop11](https://github.com/rockop11)
- Email: [poncerodrigom@gmail.com](mailto:poncerodrigom@gmail.com)

<div align="center">
<sub>Designed and built by Rodrigo Ponce · 2026</sub>
</div>
