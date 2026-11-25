# MORIVA GROUP LIMITED — Website

Website ya MORIVA GROUP LIMITED (Next.js + Tailwind CSS), kwa lugha mbili: **Kiswahili (SW)** na **English (EN)**.

## Kuanza (local)

```bash
npm install
npm run dev
```

Fungua http://localhost:3000. Itakupeleka moja kwa moja kwenye `/sw`.

## Muundo wa project

```
app/
  globals.css            # Rangi (navy, gold) na font
  [lang]/layout.tsx      # Layout kuu: Header + Footer, kwa kila lugha
  [lang]/page.tsx        # Ukurasa wa Home
components/
  Header.tsx             # Menyu + kitufe cha SW | EN
  Footer.tsx
  ui.tsx                 # Container, Eyebrow, ButtonLink
dictionaries/
  en.ts                  # Maandishi yote ya Kiingereza
  sw.ts                  # Maandishi yote ya Kiswahili (muundo sawa na en.ts)
lib/
  i18n.ts                # Lugha zinazotumika + getDictionary()
  site.ts                # Mawasiliano ya kampuni + njia (routes) za kurasa
public/images/           # Picha (logo, tanzanite, sekta, n.k.)
```

## Lugha

- URL zote zina lugha mbele: `/sw/about`, `/en/about`.
- Kubadilisha maandishi: hariri `dictionaries/sw.ts` au `dictionaries/en.ts`.
- Ukiongeza maandishi mapya kwenye `en.ts`, TypeScript itakulazimisha uyaongeze pia kwenye `sw.ts`.

## Kurasa

| Ukurasa | Njia | Hali |
|---|---|---|
| Home | `/` | ✅ |
| About Us | `/about` | ⏳ |
| Our Sectors | `/sectors` | ⏳ |
| Projects & TESFOS | `/tesfos` | ⏳ |
| Investment | `/investment` | ⏳ |
| Governance | `/governance` | ⏳ |
| Contact | `/contact` | ⏳ |
