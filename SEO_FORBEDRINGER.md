# SEO & Geo-Targeting Forbedringsplan for ARTHEA.dk

## Oversigt
ARTHEA er en frisør- og stylingvirksomhed i København. Denne plan indeholder konkrete forbedringer
for bedre Google-rangering, lokal synlighed og geo-targeting.

---

## 1. Struktureret Data (Schema.org / JSON-LD) — KRITISK

### Problem
De fleste frisørhjemmesider mangler struktureret data, hvilket betyder at Google ikke forstår
virksomhedens type, lokation, åbningstider, priser og anmeldelser.

### Løsning
Se filen `structured-data.json` — implementer dette JSON-LD script i `<head>` på alle sider.

**Fordele:**
- Google viser rich snippets (stjerner, åbningstider, adresse) direkte i søgeresultater
- Bedre lokal søgerangering
- Mulighed for at dukke op i Google Maps pack (de 3 øverste lokale resultater)

---

## 2. Meta Tags & Open Graph — VIGTIG

### Anbefalinger for forsiden:
```html
<title>ARTHEA | Frisør & Styling i København — Book Online</title>
<meta name="description" content="ARTHEA er din kreative frisør i København.
Specialister i farvning, klipning, bryllupsfrisurer og moderne herreklip. Book din tid online.">
<meta name="keywords" content="frisør københavn, frisør kbh, hårfarve københavn,
klipning københavn, bryllupsfrisør, herreklip københavn, ARTHEA">
```

### For undersider:
- **/services**: `<title>Behandlinger & Priser | ARTHEA Frisør København</title>`
- **/about**: `<title>Om Os — Mød Teamet | ARTHEA Frisør København</title>`
- **/booking**: `<title>Book Tid Online | ARTHEA Frisør København</title>`

### Open Graph (til deling på sociale medier):
```html
<meta property="og:title" content="ARTHEA | Frisør & Styling i København">
<meta property="og:description" content="Kreativ frisør i København. Specialister i farvning, klipning og styling.">
<meta property="og:image" content="https://www.arthea.dk/images/og-image.jpg">
<meta property="og:url" content="https://www.arthea.dk">
<meta property="og:type" content="website">
<meta property="og:locale" content="da_DK">
```

---

## 3. Geo-Targeting — VIGTIG FOR LOKAL SEO

### 3.1 HTML Geo Meta Tags
```html
<meta name="geo.region" content="DK-84">
<meta name="geo.placename" content="København">
<meta name="geo.position" content="55.6761;12.5683">
<meta name="ICBM" content="55.6761, 12.5683">
```

### 3.2 hreflang Tags
```html
<link rel="alternate" hreflang="da" href="https://www.arthea.dk/">
<link rel="alternate" hreflang="x-default" href="https://www.arthea.dk/">
```

### 3.3 Google Business Profile
- **Opret/optimer Google Business Profile** (tidligere Google My Business)
- Tilføj alle services med priser
- Upload professionelle billeder regelmæssigt
- Bed kunder om anmeldelser
- Svar på alle anmeldelser (positivt og negativt)

### 3.4 NAP Konsistens (Name, Address, Phone)
Sørg for at firmanavn, adresse og telefonnummer er **100% identiske** på:
- Hjemmesiden
- Google Business Profile
- Facebook
- Instagram
- Alle online kataloger (Krak, De Gule Sider, Eniro, etc.)

---

## 4. Teknisk SEO

### 4.1 robots.txt
Se filen `robots.txt` — tillader crawling af hele sitet og peger på sitemap.

### 4.2 Sitemap
Se filen `sitemap.xml` — indeholder alle sider med prioriteringer.

### 4.3 Canonical URLs
```html
<link rel="canonical" href="https://www.arthea.dk/services">
```
Tilføj på ALLE sider for at undgå duplicate content.

### 4.4 Performance
- Komprimer billeder (WebP format, max 200KB per billede)
- Aktiver lazy loading: `<img loading="lazy">`
- Minificer CSS og JavaScript
- Aktiver gzip/brotli komprimering på serveren
- Mål: Core Web Vitals alle i "grøn zone"

### 4.5 Mobile-First
- Sørg for responsivt design (vigtigt: Google indexerer mobile version først)
- Touch-venlige knapper (min. 48x48px)
- Læsbar tekst uden zoom

---

## 5. Indholdsoptimering

### 5.1 Semantisk HTML
```html
<header>  <!-- Logo, navigation -->
<nav>     <!-- Hovednavigation -->
<main>    <!-- Hovedindhold -->
<article> <!-- Blogindlæg, services -->
<section> <!-- Sektioner af indhold -->
<footer>  <!-- Kontakt, links, åbningstider -->
```

### 5.2 Overskriftsstruktur
- **H1**: Kun ÉN per side (fx "Frisør & Styling i København")
- **H2**: Undersektioner (fx "Vores Behandlinger", "Mød Teamet")
- **H3**: Detaljerede emner (fx "Balayage", "Herreklip")

### 5.3 Alt-tags på billeder
```html
<img src="team-thea.jpg" alt="Thea, grundlægger af ARTHEA frisør i København">
<img src="balayage.jpg" alt="Balayage hårfarvning hos ARTHEA København">
```

### 5.4 Intern Linking
- Link fra forsiden til alle servicesider
- Link fra servicesider til booking
- Brug beskrivende anchor-tekst (ikke "klik her")

---

## 6. Lokal SEO Content Strategi

### 6.1 Blogindlæg (anbefalet)
Opret en blog med indhold som:
- "Trends i hårmode 2026 — din frisør i København anbefaler"
- "Hvordan vedligeholder du din balayage?"
- "Guide: Sådan vælger du den rigtige frisør i København"
- "Bryllupsfrisurer 2026 — inspiration fra ARTHEA"

### 6.2 FAQ-sektion
Tilføj en FAQ med struktureret data (se `structured-data.json`):
- "Hvor ligger ARTHEA?"
- "Hvad koster en klipning?"
- "Kan jeg booke online?"
- "Hvilke farvemærker bruger I?"

### 6.3 Lokale søgeord at fokusere på:
| Søgeord | Månedsvolumen (estimat) |
|---------|------------------------|
| frisør københavn | Højt |
| frisør kbh | Medium |
| hårfarve københavn | Medium |
| balayage københavn | Medium |
| herreklip københavn | Medium |
| bryllupsfrisør københavn | Lavt-Medium |
| bedste frisør københavn | Medium |
| frisør nørrebro/vesterbro/etc. | Medium |

---

## 7. Backlink Strategi

- Registrer på **Krak.dk**, **De Gule Sider**, **Eniro.dk**
- Samarbejd med lokale bryllupsplanlæggere og fotografer
- Få omtale i danske livsstilsmedier
- Deltag i lokale events og få presseomtale
- Opbyg links fra sociale medier (Instagram, TikTok, Facebook)

---

## 8. Tracking & Måling

- Opsæt **Google Analytics 4** med events for booking-klik
- Opsæt **Google Search Console** for at overvåge søgeord og performance
- Tilføj **Google Tag Manager** for fleksibel tracking
- Opsæt konverteringssporing for online bookinger

---

## Prioriteret Handlingsplan

| Prioritet | Opgave | Effekt |
|-----------|--------|--------|
| 🔴 Kritisk | Struktureret data (JSON-LD) | Høj |
| 🔴 Kritisk | Google Business Profile optimering | Høj |
| 🟠 Høj | Meta tags & Open Graph | Høj |
| 🟠 Høj | robots.txt & sitemap.xml | Medium |
| 🟠 Høj | Core Web Vitals / performance | Høj |
| 🟡 Medium | Geo meta tags & hreflang | Medium |
| 🟡 Medium | Alt-tags på alle billeder | Medium |
| 🟡 Medium | NAP konsistens | Høj |
| 🟢 Løbende | Blog / indhold | Høj (langsigtet) |
| 🟢 Løbende | Backlinks | Høj (langsigtet) |
