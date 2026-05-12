# SPEC-02 — Statische Site-Struktur

**Projekt:** NADR (Nachrichten, Hintergründe, Region)
**Version:** 1.0
**Datum:** 2026-04-18
**Status:** Gültig

---

## 1. Zweck & Anwendungsfall

Diese Spec beschreibt die vollständige statische Site-Struktur des NADR-Projekts. Sie richtet sich an eine KI oder einen Entwickler, die/der die Site von Grund auf neu aufbauen soll — ohne Zugriff auf das bestehende CMS.

Die Site ist eine deutschsprachige Nachrichtenplattform. Sie besteht ausschließlich aus statischen HTML-Dateien, die per Python-Pipeline aus einem CMS-Export generiert werden. Es gibt keinen Server-seitigen Render-Prozess zur Laufzeit. Alle Seiten werden vorab gerendert und als fertige `.html`-Dateien in ein Deployment-Verzeichnis (`deploy/`) geschrieben.

**Kernmerkmale:**
- Drei Seiten-Typen: Startseite, Kategorieseite, Beitragsseite
- Gemeinsame CSS-Architektur: `global.css` + seiten-spezifische Dateien
- Header und Footer werden inline gerendert (kein SSI im Produktionsbetrieb)
- Consent-Banner (DSGVO) ist in jede Seite eingebettet
- Schema.org-Markup (JSON-LD) für SEO auf allen Seiten
- AdSense-Integration auf Kategorie- und Beitragsseiten

---

## 2. Seiten-Typen und ihre Funktion

| Seiten-Typ       | Datei-Beispiel                        | Funktion                                                                 |
|------------------|---------------------------------------|--------------------------------------------------------------------------|
| **Startseite**   | `deploy/index.html`                   | Einstiegspunkt; zeigt Latest News, Kategorie-Blöcke, Region-Tabs         |
| **Kategorieseite** | `deploy/politik/index.html`         | Listet alle Beiträge einer Kategorie; Grid + Liste + Pagination           |
| **Beitragsseite** | `deploy/politik/mein-artikel/index.html` | Zeigt einzelnen Beitrag; Artikel + Sidebar + Related Posts           |

Alle anderen Verzeichnisse (z. B. `/impressum/`, `/datenschutz/`) folgen demselben Muster einer Beitragsseite ohne Sidebar, sind jedoch nicht Teil dieser Spec.

---

## 3. URL-Struktur

Alle Seiten folgen einem einheitlichen Pfad-Schema. Jede Seite ist ein `index.html` in einem eigenen Verzeichnis, sodass saubere URLs ohne Datei-Extension entstehen.

```
Startseite:        /                          → deploy/index.html
Kategorieseite:    /{kategorie-slug}/          → deploy/{slug}/index.html
Kategorie Seite 2: /{kategorie-slug}/page/2/   → deploy/{slug}/page/2/index.html
Beitragsseite:     /{kategorie-slug}/{post-slug}/  → deploy/{slug}/{post-slug}/index.html
```

**Regeln:**
- Slugs bestehen ausschließlich aus Kleinbuchstaben, Ziffern und Bindestrichen (`[a-z0-9-]`)
- Keine Sonderzeichen, keine Unterstriche
- Canonical-URLs zeigen immer auf Seite 1 der Kategorieseite, unabhängig von der aktuellen Seite
- Trailing Slash ist obligatorisch bei allen URLs

**Beispiele:**
```
https://www.nadr.de/
https://www.nadr.de/politik/
https://www.nadr.de/politik/page/2/
https://www.nadr.de/politik/bundestagswahl-analyse-2026/
https://www.nadr.de/region/bretten-stadtfest/
```

---

## 4. HTML-Grundgerüst

Jede Seite folgt exakt diesem Skelett. Abweichungen nur in den markierten Bereichen.

```html
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{SEITENTITEL} | NADR</title>                      <!-- Pflicht -->
  <meta name="description" content="{META-DESCRIPTION}">   <!-- Pflicht -->
  <link rel="canonical" href="{CANONICAL-URL}">            <!-- Pflicht -->

  <!-- Schema.org JSON-LD (Pflicht, seiten-typ-abhängig) -->
  <script type="application/ld+json">{...}</script>

  <!-- Consent (DSGVO) — immer vor den CSS-Dateien -->
  <link rel="stylesheet" href="/consent.css">
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500
    });
  </script>

  <!-- AdSense (nur auf Kategorie- und Beitragsseiten) -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>

  <!-- Stylesheets — Reihenfolge ist bindend -->
  <link rel="stylesheet" href="/global.css">
  <link rel="stylesheet" href="/{SEITEN-TYP}.css">  <!-- frontpage.css / category_page.css / post_page.css -->
</head>
<body>

  <!-- Consent-Banner (direkt nach <body>, vor allem anderen) -->
  {CONSENT_BODY_HTML}

  <!-- Header (inline gerendert, kein SSI) -->
  <div class="page-shell">
    <header class="site-header">...</header>
    <script src="/mobile_nav.js"></script>

    <!-- Main-Inhalt (seiten-typ-spezifisch) -->
    <main class="{MAIN-KLASSE}">
      ...
    </main>

  </div><!-- /.page-shell -->

  <!-- Footer (inline gerendert) -->
  <footer class="site-footer">...</footer>

</body>
</html>
```

**Pflichtbestandteile im `<head>`:**

| Element                        | Pflicht | Hinweis                                              |
|-------------------------------|---------|------------------------------------------------------|
| `charset="utf-8"`             | Ja      | Immer erste Meta-Angabe                             |
| `viewport`                    | Ja      | Exakt wie angegeben                                 |
| `<title>`                     | Ja      | Format: `{Titel} | NADR` (Startseite: nur `NADR – Nachrichten, Hintergründe, Region`) |
| `<meta name="description">`   | Ja      | Max. 160 Zeichen                                    |
| `<link rel="canonical">`      | Ja      | Absolut-URL mit Trailing Slash                      |
| JSON-LD Schema.org            | Ja      | Typ abhängig vom Seiten-Typ (s. unten)             |
| Consent CSS + JS              | Ja      | Vor `global.css` einbinden                         |
| `global.css`                  | Ja      | Immer zuerst                                        |
| Seiten-spezifisches CSS       | Ja      | Immer nach `global.css`                             |

**Schema.org-Typen:**

| Seite          | JSON-LD-Typ                              |
|----------------|------------------------------------------|
| Startseite     | `Organization`                           |
| Kategorieseite | `BreadcrumbList`                         |
| Beitragsseite  | `NewsArticle` + `BreadcrumbList`         |

---

## 5. Startseite — Layout-Anforderungen

### 5.1 Überblick

Die Startseite wird in `deploy/index.html` geschrieben. Das `<main>`-Element trägt die Klasse `frontpage-main`.

```html
<main class="frontpage-main">
  <!-- 1. Latest News -->
  <!-- 2. Politik-Block -->
  <!-- 3. Lifestyle-Row -->
  <!-- 4. Region-Tabs -->
  <!-- 5. Verbleibende Kategorie-Blöcke -->
</main>
```

`frontpage-main` ist ein CSS Grid mit `gap: 48px`. Jede direkte Kind-Section hat `border-top: 2px solid var(--color-border)` (via `.module-shell`).

### 5.2 Latest News

Das erste Modul zeigt die neuesten Beiträge quer über alle Kategorien.

```html
<section class="frontpage-section module-shell latest-news">
  <h2 class="section-heading">Latest News</h2>
  <div class="latest-news__list">
    <!-- Mehrere .latest-news-item Einträge -->
    <article class="latest-news-item">
      <div class="latest-news-item__meta-row">
        <div class="latest-news-item__meta latest-news-item__meta--category">Politik</div>
        <div class="latest-news-item__meta latest-news-item__meta--datetime">18.04.2026 14:30</div>
      </div>
      <h3 class="latest-news-item__title"><a href="/politik/mein-artikel/">Titel des Artikels</a></h3>
    </article>
  </div>
  <div class="latest-news__featured">
    <!-- Eine .article-card--featured -->
  </div>
</section>
```

Layout: Zweispaltig (`.latest-news`), linke Spalte Liste, rechte Spalte Featured-Karte. Das `section-heading` spannt beide Spalten.

**`loading`-Attribut**: Das Bild der Featured-Karte in diesem Modul bekommt **kein** `loading="lazy"` (es ist LCP-kritisch). Alle anderen Bilder auf der Seite bekommen `loading="lazy"`.

### 5.3 Kategorie-Block

Verwendet für die Hauptkategorie (Politik) und alle verbleibenden Kategorien.

```html
<section class="frontpage-section module-shell category-block">
  <h2 class="section-heading">Politik</h2>
  <div class="category-block__grid">
    <!-- Featured-Karte (links, größer) -->
    <article class="article-card article-card--featured">...</article>
    <!-- Sekundäre Karten (rechts, Stapel) -->
    <div class="category-block__secondary">
      <article class="article-card article-card--compact">...</article>
      <article class="article-card article-card--compact">...</article>
    </div>
  </div>
</section>
```

Grid: `1.4fr 0.85fr` — Featured links, Stapel rechts.

### 5.4 Lifestyle-Row

Drei gleich breite Karten nebeneinander (`repeat(3, 1fr)`). Compact-Karten werden hier vertikal umgestellt: kein Thumbnail-Thumbnail-Raster, sondern Card-Format mit Bild oben (Aspekt 4:3) und Text darunter.

```html
<section class="frontpage-section module-shell lifestyle-row">
  <h2 class="section-heading">Lifestyle</h2>
  <div class="lifestyle-row__grid">
    <article class="article-card article-card--compact">...</article>
    <article class="article-card article-card--compact">...</article>
    <article class="article-card article-card--compact">...</article>
  </div>
</section>
```

### 5.5 Region-Tabs

Tab-Navigation für verschiedene Regionen. Das erste Tab ist per Default aktiv (Klasse `region-tabs__tab--active`), alle anderen Panels haben `hidden`.

```html
<section class="frontpage-section module-shell region-tabs">
  <h2 class="section-heading">Region</h2>
  <div class="region-tabs__tablist" role="tablist">
    <button class="region-tabs__tab region-tabs__tab--active" type="button" data-tab="0">Stuttgart</button>
    <button class="region-tabs__tab" type="button" data-tab="1">Karlsruhe</button>
  </div>
  <div class="region-tabs__panel" data-tab-panel="0">
    <!-- Featured + Liste -->
  </div>
  <div class="region-tabs__panel" data-tab-panel="1" hidden>
    <!-- Featured + Liste -->
  </div>
  <!-- Inline-Script für Tab-Interaktion (kein externe JS-Abhängigkeit) -->
  <script>
    (function(){
      var s = document.currentScript.closest(".region-tabs");
      s.addEventListener("click", function(e){
        var b = e.target.closest(".region-tabs__tab");
        if (!b) return;
        s.querySelectorAll(".region-tabs__tab").forEach(function(t){
          t.classList.toggle("region-tabs__tab--active", t === b);
        });
        s.querySelectorAll("[data-tab-panel]").forEach(function(p){
          p.hidden = p.dataset.tabPanel !== b.dataset.tab;
        });
      });
    })();
  </script>
</section>
```

### 5.6 Artikel-Karten (gemeinsame Komponenten)

Drei Varianten werden auf der Startseite verwendet:

**Featured-Karte** (`.article-card--featured`):
```html
<article class="article-card article-card--featured">
  <div class="article-card__media">
    <img src="{URL}" alt="{ALT}" loading="lazy" referrerpolicy="no-referrer">
  </div>
  <div class="article-card__body">
    <div class="article-card__eyebrow">Kategoriename</div>
    <h3 class="article-card__title"><a href="{URL}">Titel</a></h3>
    <div class="article-card__meta">{Datum}</div>
  </div>
</article>
```

**Compact-Karte** (`.article-card--compact`):
```html
<article class="article-card article-card--compact">
  <div class="article-card__media">
    <img src="{URL}" alt="{ALT}" loading="lazy" referrerpolicy="no-referrer">
  </div>
  <div class="article-card__body">
    <h3 class="article-card__title"><a href="{URL}">Titel</a></h3>
  </div>
</article>
```

**Latest-News-Item** (`.latest-news-item`): kein Bild, nur Kategorie + Datum + Titel.

Bilder ohne URL: `<div class="article-card__media article-card__media--placeholder"></div>` — kein `<img>`-Tag.

---

## 6. Kategorieseite — Layout-Anforderungen

### 6.1 Überblick

Jede Kategorie erhält ein eigenes Verzeichnis: `deploy/{slug}/index.html`. Das `<main>` trägt die Klasse `cat-main`.

```html
<main class="cat-main">
  <!-- Kopf: Titel + Beschreibung -->
  <!-- Grid: Aktuelle Beiträge (4 Spalten) -->
  <!-- AdSense-Block (nur wenn Grid UND Liste vorhanden) -->
  <!-- Liste: Weitere Beiträge (1 Spalte) -->
  <!-- Pagination -->
</main>
```

### 6.2 Kategorie-Kopf

```html
<div class="cat-head">
  <h1 class="cat-head__title">Politik</h1>
  <p class="cat-head__desc">Politische Entwicklungen, Entscheidungen und Hintergründe.</p>
</div>
```

Beschreibungen sind pro Kategorie-Slug vordefiniert (siehe `category_page_renderer.py`, `_CATEGORY_DESCRIPTIONS`).

### 6.3 Grid-Bereich

Zeigt die neuesten Beiträge in einem 4-spaltigen Grid (`repeat(4, 1fr)`).

```html
<section class="cat-section">
  <h2 class="section-heading">Aktuelle Beiträge</h2>
  <div class="cat-grid">
    <article class="cat-card">
      <a class="cat-card__media-link" href="{URL}" tabindex="-1" aria-hidden="true">
        <div class="cat-card__media">
          <img src="{URL}" alt="{ALT}" loading="lazy" referrerpolicy="no-referrer">
        </div>
      </a>
      <div class="cat-card__body">
        <time class="cat-card__date">18.04.2026 – 14:30 Uhr</time>
        <h3 class="cat-card__title"><a href="{URL}">Titel</a></h3>
      </div>
    </article>
  </div>
</section>
```

Datumsformat: `TT.MM.JJJJ – HH:MM Uhr` (Beispiel: `18.04.2026 – 14:30 Uhr`).

Das Bild-Link-Element hat `tabindex="-1"` und `aria-hidden="true"`, da der Artikel-Titel denselben Link redundant abdeckt.

### 6.4 AdSense zwischen Grid und Liste

Nur rendern, wenn **sowohl** Grid-Beiträge **als auch** Listenbeiträge vorhanden sind:

```html
<div class="cat-ad" aria-label="Anzeige">
  <ins class="adsbygoogle"
       style="display:block"
       data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
       data-ad-slot="XXXXXXXXXX"
       data-ad-format="auto"
       data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>
```

### 6.5 Listen-Bereich

Zeigt weitere Beiträge als horizontale Zeilen (Thumbnail links, Text rechts).

```html
<section class="cat-section">
  <h2 class="section-heading">Weitere Beiträge</h2>
  <div class="cat-list">
    <article class="cat-list-item">
      <a class="cat-list-item__media-link" href="{URL}" tabindex="-1" aria-hidden="true">
        <div class="cat-list-item__media">
          <img src="{URL}" alt="{ALT}" loading="lazy" referrerpolicy="no-referrer">
        </div>
      </a>
      <div class="cat-list-item__body">
        <time class="cat-list-item__date">18.04.2026 – 14:30 Uhr</time>
        <h3 class="cat-list-item__title"><a href="{URL}">Titel</a></h3>
      </div>
    </article>
  </div>
</section>
```

Thumbnail-Größe: fix `200px × 113px` (entspricht 16:9 bei 200px Breite). Keine `aspect-ratio` + `position:absolute`-Technik, sondern explizite `width`/`height`-Angaben für browserübergreifende Zuverlässigkeit.

### 6.6 Pagination

Pagination nur rendern, wenn `total_pages > 1`.

```html
<nav class="cat-pag" aria-label="Seitennavigation">
  <!-- Vorige Seite: Link wenn page > 1, sonst deaktivierter Span -->
  <a class="cat-pag__btn cat-pag__btn--prev" href="/politik/">← Vorherige</a>
  <!-- oder: -->
  <span class="cat-pag__btn cat-pag__btn--prev cat-pag__btn--disabled">← Vorherige</span>

  <span class="cat-pag__info">Seite 2 von 5</span>

  <!-- Nächste Seite -->
  <a class="cat-pag__btn cat-pag__btn--next" href="/politik/page/3/">Nächste →</a>
  <!-- oder: -->
  <span class="cat-pag__btn cat-pag__btn--next cat-pag__btn--disabled">Nächste →</span>
</nav>
```

URL-Schema für Folgeseiten: `/{slug}/page/{n}/` (ab Seite 2). Seite 1: `/{slug}/`.

---

## 7. Beitragsseite — Layout-Anforderungen

### 7.1 Überblick

Jeder Beitrag hat ein eigenes Verzeichnis: `deploy/{kategorie-slug}/{post-slug}/index.html`. Das `<main>` trägt die Klassen `page-main post-page-main`.

```html
<main class="page-main post-page-main">
  <!-- Breadcrumbs -->
  <!-- .two-column-layout (Artikel + Sidebar) -->
</main>
```

`.page-main` zentriert den Inhalt auf `max-width: var(--content-width)` mit horizontalem Padding `var(--gutter)`.

### 7.2 Breadcrumbs

```html
<nav class="post-breadcrumbs" aria-label="Breadcrumb">
  <a href="/">Startseite</a>
  <span class="post-breadcrumbs__sep">›</span>
  <a href="/politik/">Politik</a>
  <span class="post-breadcrumbs__sep">›</span>
  <span>{Artikeltitel (ggf. gekürzt)}</span>
</nav>
```

### 7.3 Zwei-Spalten-Layout

```html
<div class="two-column-layout">
  <article class="post-primary">
    <!-- Artikel-Inhalt -->
  </article>
  <aside class="post-sidebar">
    <!-- Sidebar-Inhalt -->
  </aside>
</div>
```

Grid: `minmax(0, 1fr) 340px`. Sidebar hat fixe Breite von 340px. Ab 1080px Viewport: einspaltig.

### 7.4 Artikel-Struktur

```html
<article class="post-primary">
  <!-- Artikel-Header -->
  <header class="article-header">
    <div class="article-header-inner">
      <div class="article-kicker">{Kategoriename}</div>
      <div class="post-header">
        <h1 class="post-title">{Titel}</h1>
        <div class="post-meta">
          <time datetime="{ISO-DATUM}">{Datum formatiert}</time>
        </div>
      </div>
    </div>
  </header>

  <!-- Hero-Bild (optional) -->
  <figure class="post-hero">
    <div class="post-hero__media">
      <img src="{URL}" alt="{ALT}" fetchpriority="high">
    </div>
    <figcaption class="post-hero__caption">{Bildunterschrift}</figcaption>
  </figure>

  <!-- Artikel-Text -->
  <div class="post-body">
    <!-- HTML-Inhalt des Beitrags -->
  </div>
</article>
```

Das Hero-Bild bekommt `fetchpriority="high"` (kein `loading="lazy"`), da es LCP-kritisch ist.

### 7.5 Sidebar

```html
<aside class="post-sidebar">
  <!-- Related Posts -->
  <section class="related-posts">
    <h2 class="section-heading">Ähnliche Beiträge</h2>
    <div class="related-posts__list">
      <article class="related-post">
        <a href="{URL}">
          <div class="related-post__media">
            <img src="{URL}" alt="{ALT}" loading="lazy">
          </div>
          <div class="related-post__body">
            <h3 class="related-post__title">{Titel}</h3>
          </div>
        </a>
      </article>
    </div>
  </section>

  <!-- AdSense (sticky) -->
  <div class="ad-block ad-block--sidebar" aria-label="Anzeige">
    <ins class="adsbygoogle" ...></ins>
    <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
  </div>
</aside>
```

Die Sidebar hat `position: sticky; top: 20px` um beim Scrollen sichtbar zu bleiben. Ein Inline-Script (`_render_sidebar_sticky_script`) passt `max-height` und `overflow-y` dynamisch an die Viewport-Höhe an.

---

## 8. Header & Footer

### 8.1 Aktueller Ansatz: Inline-Rendering

Obwohl Header und Footer konzeptionell als SSI-Fragmente (Server-Side Includes) angelegt waren (es existieren separate `header.html`- und `footer.html`-Dateien im Deploy-Verzeichnis), werden sie im Produktionsbetrieb **inline** in jede Seite gerendert. Der Kommentar in `frontpage_renderer.py` dokumentiert dies explizit:

```python
def render_site_header(header: Dict[str, Any] = None) -> str:
    """Render the site header inline — no SSI dependency."""
```

**Begründung:** Statische Hoster (Netlify, GitHub Pages, S3) unterstützen kein SSI. Inline-Rendering eliminiert die Abhängigkeit und ermöglicht einfacheres Deployment.

### 8.2 Header-Struktur

```html
<div class="page-shell">
  <header class="site-header">
    <div class="header-top">
      <div class="header-logo">
        <a class="site-header__brand" href="/">
          <!-- Logo: <picture> mit WebP-Source + PNG-Fallback -->
          <picture>
            <source srcset="/pfad/logo.webp" type="image/webp">
            <img src="/pfad/logo.png" alt="NADR" width="1116" height="316" fetchpriority="high">
          </picture>
        </a>
      </div>
    </div>
    <div class="header-nav-wrapper">
      <!-- header-nav-wrapper ist position:sticky; top:0 -->
      <nav class="main-nav site-header__nav" aria-label="Hauptnavigation">
        <ul class="main-nav__list">
          <li class="main-nav__item">
            <a class="site-header__nav-link" href="/politik/">Politik</a>
          </li>
          <!-- Dropdown-Item: -->
          <li class="main-nav__item has-dropdown">
            <a class="site-header__nav-link" href="/region/">Region</a>
            <ul class="dropdown">
              <li class="dropdown__item"><a href="/stuttgart/">Stuttgart</a></li>
              <li class="dropdown__item"><a href="/karlsruhe/">Karlsruhe</a></li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  </header>
  <script src="/mobile_nav.js"></script>
  <!-- Hier kommt <main>... -->
```

**Wichtige CSS-Details des Headers:**
- Logo-Bild: fixe Breite `575px`, Höhe `auto`
- Nav-Wrapper: `position: sticky; top: 0; z-index: 1000` mit Box-Shadow und rotem Top-Border (4px, `var(--color-accent)`)
- Nav-Links: `font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em`

### 8.3 Footer-Struktur

Der Footer ist in `import_pipeline/site_footer.py` definiert. Er enthält mindestens:
- Spalten mit Kategorie-Links
- Copyright-Zeile
- Links zu Impressum und Datenschutz

```html
<footer class="site-footer">
  <div class="site-footer__inner">
    <!-- Spalten mit Links -->
  </div>
  <div class="site-footer__bottom">
    <p>&copy; {JAHR} NADR. Alle Rechte vorbehalten.</p>
  </div>
</footer>
```

### 8.4 Wann SSI sinnvoll wäre

Für künftige Projekte auf einem Apache/Nginx-Server mit SSI-Unterstützung kann die folgende Variante genutzt werden:

```html
<!--#include virtual="/header.html" -->
<main>...</main>
<!--#include virtual="/footer.html" -->
```

Vorteil: Header/Footer-Änderungen müssen nur an einer Datei vorgenommen werden. Nachteil: Abhängigkeit vom Server, kein Betrieb auf statischen Hostern.

---

## 9. CSS-Architektur

### 9.1 Prinzip

Die CSS-Architektur folgt einem zwei-Ebenen-Modell:

```
global.css          ← Basis-Tokens, Reset, gemeinsame Komponenten (Header, Nav, Footer, Grid-Shell)
frontpage.css       ← Layout und Komponenten der Startseite
category_page.css   ← Layout und Komponenten der Kategorieseite
post_page.css       ← Layout und Komponenten der Beitragsseite
consent.css         ← DSGVO-Banner (eigenständig, immer zuerst geladen)
```

`global.css` wird auf **jeder** Seite geladen. Die seiten-spezifische CSS-Datei kommt immer danach.

### 9.2 CSS Custom Properties in `global.css`

Alle visuellen Werte sind als Custom Properties (Design-Tokens) in `:root` definiert:

```css
:root {
  /* Farben */
  --color-bg:             #ffffff;
  --color-text-primary:   #111111;
  --color-text-secondary: #666666;
  --color-accent:         #d40000;   /* Rot — Akzentfarbe für Kategorien, Hover, Buttons */
  --color-border:         #e5e5e5;

  /* Typografie */
  --font-base:            Gotham XNarrow, "Avenir Next Condensed", "Arial Narrow", sans-serif;
  --font-size-body:       16px;
  --font-size-meta:       12px;
  --font-size-h1:         36px;
  --font-size-h2:         24px;
  --font-size-h3:         18px;
  --line-height-body:     1.6;
  --line-height-heading:  1.2;

  /* Abstände */
  --space-4:  4px;
  --space-8:  8px;
  --space-12: 12px;
  --space-16: 16px;
  --space-24: 24px;
  --space-32: 32px;
  --space-48: 48px;
  --space-64: 64px;

  /* Layout */
  --content-width:  1200px;   /* Maximale Seitenbreite */
  --reading-width:  780px;    /* Maximale Artikelbreite */
  --gutter:         28px;     /* Seitlicher Innenabstand */
}
```

### 9.3 Globale Klassen (gemeinsam nutzbar)

| Klasse                    | Beschreibung                                              |
|--------------------------|-----------------------------------------------------------|
| `.page-shell`             | Outer-Wrapper, `min-height: 100vh`                       |
| `.page-main`              | Zentrierter Content-Wrapper, max-width + Gutter          |
| `.two-column-layout`      | Grid `1fr 340px` für Artikel + Sidebar                   |
| `.section-heading`        | Uppercase-Überschrift mit horizontaler Linie rechts      |
| `.type-kicker`            | Rote, uppercase, kleine Kategorie-Bezeichnung            |
| `.type-overline`          | Grau, uppercase, kleine Bezeichnung                      |
| `.site-header`            | Header-Wrapper                                            |
| `.header-nav-wrapper`     | Sticky Nav-Bar                                            |
| `.main-nav__list`         | Horizontale Nav-Liste                                    |

### 9.4 In-Source CSS (Python-Pipeline)

Im NADR-Projekt existieren die CSS-Inhalte **doppelt**:
1. Als Python-String in den Renderer-Modulen (z. B. `frontpage_css()` in `frontpage_renderer.py`)
2. Als ausgelieferte `.css`-Dateien in `deploy/`

Die `deploy/*.css`-Dateien sind die **maßgebliche Quelle** für das laufende System. Die Python-Strings wurden in frühen Entwicklungsphasen genutzt und können veraltet sein. Bei Konflikten gilt: `deploy/*.css` hat Vorrang.

---

## 10. Responsive / Mobile Anforderungen

### 10.1 Breakpoints

| Breakpoint   | Breite       | Betroffene Elemente                                               |
|--------------|--------------|-------------------------------------------------------------------|
| Desktop      | > 1080px     | Alle Layouts wie beschrieben                                     |
| Tablet       | ≤ 1080px     | Startseite: Latest-News einspaltig; Kategorie-Block einspaltig; Zwei-Spalten-Layout einspaltig |
| Tablet klein | ≤ 960px      | Kategorie-Grid: 4 → 2 Spalten                                    |
| Mobil        | ≤ 900px      | Lifestyle-Row: 3 → 1 Spalte; Compact-Card: Thumbnail auf 90px   |
| Mobil klein  | ≤ 640px      | Kategorie-Grid: 2 → 1 Spalte; Compact-Card: volles Bild oben   |

### 10.2 Regeln

- **Kein Horizontal-Scrolling** auf mobilen Geräten. Alle Grid-Spalten müssen auf `1fr` oder `minmax(0, 1fr)` fallen.
- **`min-width: 0`** auf allen Grid-Kindern setzen, die Text oder Bilder enthalten, um Overflow in CSS Grid zu verhindern.
- **Bilder**: Immer `max-width: 100%; display: block` (via `global.css` Reset). Bilder nie breiter als ihr Container.
- **Touch-Targets**: Alle klickbaren Elemente (Buttons, Links in der Nav) haben mindestens `44px × 44px` effektive Klickfläche.
- **Sticky Nav**: `header-nav-wrapper` bleibt auf allen Breakpoints sticky. Auf Mobilgeräten wird die Navigation via `mobile_nav.js` in ein Hamburger-Menü umgewandelt.
- **Schriftgrößen**: Überschriften verwenden `clamp()` für fluid sizing (Beispiel Featured-Card-Titel: `clamp(1.8rem, 2.8vw, 2.8rem)`).
- **Abstände**: `padding-bottom` und `gap` werden auf kleinen Viewports reduziert (z. B. `frontpage-main`: Desktop `72px` → Mobil `56px`).

### 10.3 Kein Media-Query-Chaos

Responsive-Regeln werden **am Ende** jeder CSS-Datei in einem zusammenhängenden Block platziert, nicht verstreut. Reihenfolge: größter Breakpoint zuerst (`max-width: 1080px`), dann kleiner werdend.

---

## 11. Checkliste

Eine KI oder ein Entwickler kann diese Checkliste nutzen, um eine neu generierte Site zu validieren.

### HTML & SEO
- [ ] Jede Seite hat `charset`, `viewport`, `<title>`, `<meta name="description">`, `<link rel="canonical">`
- [ ] Canonical-URL ist absolut und endet mit `/`
- [ ] `<html lang="de">` ist gesetzt
- [ ] JSON-LD Schema.org ist vorhanden und korrekt typisiert
- [ ] LCP-Bild (Hero, Featured-Karte der Latest News) hat KEIN `loading="lazy"`, aber `fetchpriority="high"`
- [ ] Alle anderen Bilder haben `loading="lazy"`
- [ ] Bilder haben immer ein `alt`-Attribut (leer wenn dekorativ)
- [ ] Duplicate `<h1>` pro Seite vermeiden: Startseite hat kein `<h1>` (nur `<h2>` für Sektionen), Kategorie- und Beitragsseiten haben genau ein `<h1>`

### CSS
- [ ] `global.css` wird vor allen anderen CSS-Dateien geladen
- [ ] `consent.css` wird vor `global.css` geladen
- [ ] Seiten-spezifische CSS-Datei ist korrekt (`frontpage.css` / `category_page.css` / `post_page.css`)
- [ ] CSS Custom Properties aus `:root` werden nicht inline überschrieben

### Layout & Responsive
- [ ] Kein Horizontal-Scroll auf 375px Viewport-Breite
- [ ] `min-width: 0` auf allen Grid-Kindern mit Text
- [ ] Grid-Layouts kollabieren korrekt auf mobilen Breakpoints
- [ ] Sticky Nav funktioniert (nicht durch `overflow:hidden` auf Parent-Elementen blockiert)

### Funktionalität
- [ ] Region-Tabs: nur erstes Panel sichtbar, `hidden`-Attribut auf allen anderen
- [ ] Pagination: deaktivierte Buttons sind `<span>` nicht `<a>`, haben Klasse `--disabled`
- [ ] Consent-Banner ist vorhanden und in der richtigen Reihenfolge im DOM (direkt nach `<body>`)
- [ ] `mobile_nav.js` wird nach dem Header-HTML eingebunden
- [ ] AdSense-Block auf Kategorieseite nur wenn beide Bereiche (Grid + Liste) befüllt sind

### URLs
- [ ] Alle internen Links sind relative Root-Pfade (beginnen mit `/`)
- [ ] Alle URLs enden mit Trailing Slash
- [ ] Pagination-URLs ab Seite 2: `/{slug}/page/{n}/`
- [ ] Canonical auf Kategorieseiten zeigt immer auf Seite 1 (`/{slug}/`)

---

## 12. Anpassung für andere Projekte

Diese Spec beschreibt NADR-spezifische Werte. Beim Übertragen auf ein anderes Projekt müssen folgende Elemente angepasst werden:

### Zwingend anpassen

| Element                         | NADR-Wert                              | Zu ersetzen durch                              |
|---------------------------------|----------------------------------------|------------------------------------------------|
| `--color-accent`                | `#d40000` (Rot)                        | Primärfarbe des Projekts                       |
| `--font-base`                   | Gotham XNarrow / Avenir Next Condensed | Projektspezifische Schriftart                  |
| `--content-width`               | `1200px`                               | Gewünschte max. Seitenbreite                   |
| Site-Name im `<title>`          | `NADR`                                 | Name des Projekts                              |
| `lang`-Attribut                 | `de`                                   | Sprache des Projekts                           |
| AdSense Client/Slot             | `ca-pub-1362455520155929` / `3550656757` | Eigene AdSense-IDs oder komplett entfernen   |
| Canonical-Base-URL              | `https://www.nadr.de`                  | Domain des Projekts                            |
| Schema.org `Organization.name`  | `"NADR"`                               | Name des Projekts                              |
| Kategorie-Beschreibungen        | Vordefiniert in `_CATEGORY_DESCRIPTIONS` | Eigene Kategorien und Beschreibungen         |

### Optional anpassen

| Element                         | Anmerkung                                                     |
|---------------------------------|---------------------------------------------------------------|
| Breakpoints                     | Können bei anderem Content-Mix angepasst werden              |
| `--reading-width`               | Je nach Typografie-Entscheidung                              |
| `--gutter`                      | Abhängig von Viewport und Design                             |
| Anzahl Grid-Spalten (Kategorie) | Standardmäßig 4; kann auf 3 reduziert werden                |
| Sidebar-Breite                  | Standardmäßig 340px; je nach Content                        |
| Schriftgrößen in `clamp()`      | An neue Schriftfamilie und Designziele anpassen              |

### Nicht ändern (strukturell)

Die folgenden Strukturen sind framework-agnostisch und können 1:1 übernommen werden:
- HTML-Grundgerüst (Head-Reihenfolge, Body-Struktur)
- Breadcrumb-Struktur
- Pagination-Logik und URL-Schema
- `loading="lazy"` / `fetchpriority="high"` Strategie
- Tab-Pattern für Region-Tabs
- Zwei-Ebenen-CSS-Architektur (global + seiten-spezifisch)

---

## 13. URL-Routing & Delivery-Router

### 13.1 Zweck und Rolle im System

`delivery_router.py` (Modul: `import_pipeline/delivery_router.py`) ist die zentrale Routing-Schicht der Build-Pipeline. Seine Aufgabe ist es, einen eingehenden URL-Pfad einem Content-Typ zuzuordnen — also zu entscheiden, ob ein Pfad eine Startseite, eine Kategorieseite, einen Beitrag, eine statische Seite oder eine 404-Situation darstellt.

Die Klasse `DeliveryRouter` ist ein unveraenderbares Datenobjekt (`@dataclass(frozen=True)`), das drei vorbereitete Lookup-Tabellen haelt:

| Attribut                  | Schluessel        | Wert         |
|--------------------------|-------------------|--------------|
| `posts_by_full_url`       | URL-Pfad (z. B. `/politik/mein-artikel/`) | vollstaendiges Post-Objekt aus `posts.json` |
| `categories_by_slug`      | Kategorie-Slug (z. B. `politik`)         | vollstaendiges Category-Objekt aus `categories.json` |
| `static_pages_by_path`    | URL-Pfad (z. B. `/impressum/`)           | vollstaendiges Static-Page-Objekt aus `static_pages.json` |

### 13.2 Aufrufzeitpunkt: Build-Zeit, nicht Laufzeit

Der Router wird **ausschliesslich zur Build-Zeit** verwendet. Er hat keine Funktion im laufenden Web-Server-Betrieb. Der typische Ablauf ist:

1. `load_delivery_router(export_dir)` liest die JSON-Exportdateien ein und baut die Lookup-Tabellen auf.
2. Die Build-Pipeline iteriert ueber alle bekannten Pfade und ruft `router.resolve_request(path)` auf, um den passenden Renderer zu ermitteln.
3. Der entsprechende Renderer (z. B. `frontpage_renderer.py`, `category_page_renderer.py`, `post_page_renderer.py`) erzeugt die fertige HTML-Datei.
4. Die HTML-Datei wird in das `deploy/`-Verzeichnis geschrieben.

Zur Laufzeit auf dem Webserver existiert der Router nicht mehr. Alle Routing-Entscheidungen sind durch die statische Verzeichnisstruktur (jede Seite ist ein `index.html` in einem eigenen Verzeichnis) bereits implizit getroffen.

### 13.3 URL-auf-Content-Typ-Mapping

Die Methode `resolve_request(path: str) -> Dict[str, Any]` implementiert folgende Prioritaetsreihenfolge:

```python
# 1. Startseite
if path == "/":
    return {"type": "home"}

# 2. Beitrag (exakter Pfad-Match gegen posts_by_full_url)
post = self.posts_by_full_url.get(path)
if post is not None:
    return {"type": "post", "data": post}

# 3. Statische Seite (exakter Pfad-Match gegen static_pages_by_path)
static_page = self.static_pages_by_path.get(path)
if static_page is not None:
    return {"type": "static_page", "data": static_page}

# 4. Kategorieseite (strukturelle Erkennung: genau zwei Slashes, z. B. /politik/)
if path.startswith("/") and path.endswith("/") and path.count("/") == 2:
    slug = path[1:-1]
    category = self.categories_by_slug.get(slug)
    if category is not None:
        return {"type": "category", "data": category}

# 5. Nicht gefunden
return {"type": "404"}
```

**Wichtig:** Kategorieseiten werden anhand der Pfadstruktur erkannt (genau zwei Forward-Slashes: `/slug/`), nicht durch einen vollstaendigen URL-Lookup. Dies erlaubt es, Pagination-Seiten wie `/politik/page/2/` separat zu behandeln — sie passen nicht auf das `count("/") == 2`-Kriterium und muessen von der aufrufenden Pipeline-Schicht eigenstaendig aufgeloest werden.

Die Beitragspfade stammen aus dem Feld `legacy_url` im Post-Objekt. Die Hilfsfunktion `_extract_path(legacy_url)` extrahiert daraus ausschliesslich den Pfad-Anteil (ohne Schema, Host und Query-String), sodass vollstaendige URLs aus dem CMS-Export direkt verarbeitbar sind.

### 13.4 Datenbasis und Ladevorgang

`load_delivery_router(export_dir: Path)` laedt drei JSON-Dateien:

| Datei                              | Inhalt                              |
|------------------------------------|-------------------------------------|
| `{export_dir}/posts.json`          | Alle Beitraege (`items`-Array)      |
| `{export_dir}/categories.json`     | Alle Kategorien (`items`-Array)     |
| `{export_dir}/../../../ap8_1/export/static_pages.json` | Statische Seiten (anderer Export-Zweig) |

Der Pfad fuer `static_pages.json` wird ueber `_static_pages_export_path()` aufgeloest und liegt ausserhalb des Haupt-Export-Verzeichnisses (zwei Ebenen hoeher, dann `ap8_1/export/`). Dies spiegelt die getrennte Herkunft dieser Inhalte aus einem anderen CMS-Modul wider.

Beim Laden werden Duplikate aktiv geprueft: doppelte Post-Pfade, Kategorie-Slugs oder statische Seitenpfade fuhren zu einem `ValueError` — ein fruehzeitiger Schutz vor Datenproblemen im CMS-Export.

### 13.5 Zusammenspiel mit `.htaccess` Rewrite-Regeln

Da die Site vollstaendig statisch ist und alle Seiten als `index.html` in eigenen Verzeichnissen liegen, ist kein komplexes serverseitiges Rewriting noetig. Der Apache-Webserver liefert bei einer Anfrage auf `/politik/` automatisch `/politik/index.html` — das ist Standard-Verhalten ohne jede Rewrite-Regel.

`.htaccess`-Regeln sind jedoch fuer folgende Faelle relevant:

| Anwendungsfall                           | Rewrite-Ansatz                                                  |
|------------------------------------------|-----------------------------------------------------------------|
| Trailing-Slash erzwingen                 | `RewriteRule ^([^/]+)$ /$1/ [R=301,L]` — leitet `/politik` auf `/politik/` um |
| 404-Seite ausliefern                     | `ErrorDocument 404 /404/index.html`                            |
| `www.` erzwingen                         | Redirect auf kanonische Domain                                  |
| HTTP → HTTPS                             | Standard-Redirect                                               |

Der `DeliveryRouter` selbst hat keine Kenntnis von `.htaccess`. Er arbeitet ausschliesslich mit den Pfaden aus den JSON-Exportdaten. Die Konsistenz zwischen den vom Router erzeugten Pfaden (Trailing Slash obligatorisch, vgl. Abschnitt 3) und den `.htaccess`-Regeln liegt in der Verantwortung der Deploy-Konfiguration.

### 13.6 Relevanz fuer andere Projekte

Das Muster des `DeliveryRouter` ist bewusst allgemein gehalten und eignet sich als Vorlage fuer jede statisch generierte Site mit aehnlicher Content-Taxonomie. Beim Uebertragen auf ein anderes Projekt sind folgende Punkte zu beachten:

**Unveraendert uebertragbar:**
- Die Grundstruktur der `DeliveryRouter`-Klasse (frozen dataclass mit drei Lookup-Dicts)
- Die Aufloesung von `resolve_request` (Prioritaetsreihenfolge Home → Post → Static → Category → 404)
- Die Duplikat-Pruefung beim Laden
- Das Prinzip `_extract_path` fuer legacy URLs

**Anzupassen:**
- Pfade zu den JSON-Exportdateien (insbesondere der abweichende Pfad fuer `static_pages.json`)
- Die Kategorie-Erkennungslogik (`path.count("/") == 2`) falls das URL-Schema des Zielprojekts tiefer verschachtelt ist
- Erweiterung um zusaetzliche Content-Typen (z. B. `{"type": "tag_page"}` fuer tag-basierte Uebersichtsseiten)
- Pagination-Pfade (`/kategorie/page/N/`) muessen in der aufrufenden Pipeline separat behandelt werden — der Router gibt fuer diese Pfade aktuell `{"type": "404"}` zurueck, da sie nicht auf das `count("/") == 2`-Kriterium passen
