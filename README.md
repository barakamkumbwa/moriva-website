# MORIVA GROUP LIMITED — Website

Website ya MORIVA GROUP LIMITED (Next.js + Tailwind CSS), kwa lugha mbili: **English (EN, default)** na **Kiswahili (SW)**.

## Kuanza (local)

```bash
npm install
npm run dev
```

Fungua http://localhost:3000. Itakupeleka moja kwa moja kwenye `/en` (English ndiyo default).

## Muundo wa project

```
app/
  globals.css            # Rangi (navy, gold) na font
  [lang]/layout.tsx      # Layout kuu: Header + Footer, kwa kila lugha
  [lang]/page.tsx        # Home
  [lang]/about|sectors|tesfos|investment|governance|contact/page.tsx
components/
  Header.tsx             # Menyu + kitufe cha SW | EN
  Footer.tsx
  ui.tsx                 # Container, Section, PageHero, SectionTitle, NumberCard, CtaBand, ButtonLink...
  Veins.tsx              # "Mishipa ya dhahabu" (SVG) inayojichora kwenye hero
  RevealObserver.tsx     # Animation za kuingia unapo-scroll (data-reveal / data-stagger)
  CountUp.tsx            # Namba zinazohesabu (stats)
  Accordion.tsx          # FAQ
  BackToTop.tsx
  MailForm.tsx           # Form za Contact na Investment (zinafungua email app kwa mailto:)
dictionaries/
  en.ts                  # Maandishi yote ya Kiingereza
  sw.ts                  # Maandishi yote ya Kiswahili (muundo sawa na en.ts)
lib/
  locales.ts             # Lugha (en, sw), default = en
  i18n.ts                # getDictionary(), loadPage(), pageMetadata()
  site.ts                # Mawasiliano ya kampuni + njia (routes) za kurasa
public/images/           # Picha (logo, tanzanite, sekta, n.k.)
```

## Animation (bila package ya ziada)

- **Kuingia unapo-scroll:** ongeza `data-reveal="up|left|right|scale|clip|fade"` kwenye element yoyote. Kuchelewesha: `style={delay(150)}`.
- **Kwa mpangilio (stagger):** weka `data-stagger` kwenye mzazi, na watoto wataingia mmoja baada ya mwingine.
- **Mistari inayojichora:** `line-draw` (mlalo) / `line-draw-y` (wima) ndani ya element yenye `data-observe`.
- **Hero:** class `hero-in` (watoto wanaingia kwa mpangilio ukurasa unapofunguka).
- CSS yote iko kwenye `app/globals.css`. Watumiaji waliozima animation (prefers-reduced-motion) hawaoni animation.

## Lugha

- URL zote zina lugha mbele: `/sw/about`, `/en/about`.
- Kubadilisha maandishi: hariri `dictionaries/sw.ts` au `dictionaries/en.ts`.
- Ukiongeza maandishi mapya kwenye `en.ts`, TypeScript itakulazimisha uyaongeze pia kwenye `sw.ts`.

## Kurasa

| Ukurasa | Njia | Hali |
|---|---|---|
| Home | `/` | ✅ |
| About Us | `/about` | ✅ |
| Our Sectors | `/sectors` | ✅ |
| Projects & TESFOS | `/tesfos` | ✅ |
| Investment | `/investment` | ✅ |
| Governance | `/governance` | ✅ |
| Contact | `/contact` | ✅ |

## Mambo ya kumalizia baadaye

- **Forms** (Contact, Investment) kwa sasa zinafungua email app ya mtumiaji (`mailto:`). Kutuma moja kwa moja kunahitaji backend (mf. API route + SMTP/Resend).
- **Company Profile PDF**: weka faili `public/downloads/moriva-company-profile-2026.pdf`.
- **Ramani**: Contact inatumia Google Maps embed ya "Mivumoni, Wazo, Tegeta". Badilisha `mapSrc` kwenye `app/[lang]/contact/page.tsx` ukipata location sahihi.
- **Privacy Policy, Cookie Policy, Terms, Accessibility**: kurasa hizi bado hazipo (kwenye footer ni maandishi tu).
