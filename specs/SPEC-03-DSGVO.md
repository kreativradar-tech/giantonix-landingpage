# SPEC-03 — DSGVO & Legal

**Projekt:** NADR (nadr.de)
**Stand:** 2026-04-18
**Scope:** Cookie-Banner, Consent-Management, Analytics, Pflichtseiten, Footer-Links

---

## 1. Zweck & rechtliche Grundlage

### Anwendbare Gesetze
| Gesetz | Relevanz |
|---|---|
| **DSGVO Art. 6 I lit. a** | Einwilligung als Rechtsgrundlage für Analytics & Werbecookies |
| **DSGVO Art. 7** | Nachweispflicht, Widerrufbarkeit der Einwilligung |
| **DSGVO Art. 12–14** | Informationspflichten → Datenschutzerklärung |
| **TTDSG § 25** | Einwilligung vor Setzen nicht technisch notwendiger Cookies |
| **TMG / MStV** | Impressumspflicht für Telemedien |

### Grundprinzip
Technisch notwendige Cookies (Session, CSRF) dürfen ohne Einwilligung gesetzt werden. Alle übrigen Cookies (Analytics, Werbung) erfordern eine **vorherige, aktive Einwilligung** — d.h. kein Opt-out, kein Pre-checked, kein "Weiternutzen = Zustimmung".

---

## 2. Pflichtseiten

Alle drei Seiten müssen unter festen URLs erreichbar sein und im Footer verlinkt werden.

### 2.1 Impressum

**URL:** `/impressum/`
**Template-Typ:** `legal_page` (nutzt `legal_page.css`)

**Pflichtinhalt nach § 5 TMG:**
- Vollständiger Name und Anschrift des Betreibers (Privatperson oder Firma)
- E-Mail-Adresse (kein Kontaktformular als Ersatz)
- Telefonnummer (empfohlen, aber nicht zwingend)
- Bei GmbH/AG: Handelsregister, Registernummer, Geschäftsführer
- Bei journalistisch-redaktionellen Inhalten: Verantwortlicher nach § 18 MStV mit Adresse
- Umsatzsteuer-ID falls vorhanden (§ 27a UStG)

**Aktuelle NADR-Implementierung:**
- Datei: `deploy/impressum/index.html`
- Consent-Head + Banner eingebettet via `consent_module.py`
- CSS: `legal_page.css` + Font Awesome CDN

### 2.2 Datenschutzerklärung

**URL:** `/datenschutzerklaerung/`
**Template-Typ:** `legal_page`

**Pflichtinhalt nach DSGVO:**
- Name und Kontaktdaten des Verantwortlichen
- Kontaktdaten des Datenschutzbeauftragten (falls bestellt)
- Welche Daten erhoben werden (IP, Gerätedaten, Nutzungsverhalten)
- Zweck und Rechtsgrundlage je Verarbeitung
- Speicherdauer je Datenkategorie
- Abschnitt Google Analytics: Zweck, Opt-out-Möglichkeit, Datenweitergabe an USA, Standardvertragsklauseln
- Abschnitt Google AdSense: Personalisierung, Zustimmungserfordernis
- Betroffenenrechte: Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Datenübertragbarkeit
- Beschwerderecht bei Aufsichtsbehörde (zuständige Landesbehörde nennen)
- Hinweis auf Cookie-Consent und Widerrufsmöglichkeit
- Hinweis auf `localStorage`-Schlüssel `nadr_consent_v1`

**Aktuelle NADR-Implementierung:**
- Datei: `deploy/datenschutzerklaerung/index.html`
- CSS: `static_page.css`

### 2.3 Nutzungsbedingungen

**URL:** `/nutzungsbedingungen/`
**Template-Typ:** `legal_page`

**Empfohlener Mindestinhalt:**
- Geltungsbereich (wer sind die Nutzer, was ist das Angebot)
- Urheberrecht an Inhalten (Texte, Bilder, Logos)
- KI-generierte Inhalte: Kennzeichnungspflicht, Haftungsausschluss
- Haftungsausschluss für externe Links
- Änderungsvorbehalt der Nutzungsbedingungen

**Aktuelle NADR-Implementierung:**
- Datei: `deploy/nutzungsbedingungen/index.html`
- CSS: `legal_page.css` + Font Awesome CDN

---

## 3. Cookie-Banner — Anforderungen & Implementierung

### 3.1 Anforderungen (DSGVO/TTDSG-konform)

- **Kein Pre-checked:** Checkboxen für Analytics und Werbung starten unkontrolliert (unchecked)
- **Keine Vorauswahl:** "Alle akzeptieren" darf nicht vorselektiert sein
- **Kein Dark Pattern:** "Ablehnen" darf nicht versteckt oder deutlich kleiner sein
- **Granularität:** Mindestens getrennte Kontrolle für Analytics und Werbung
- **Widerruf jederzeit:** Link "Cookie-Einstellungen" im Footer öffnet das Panel erneut
- **Keine Aktivität vor Zustimmung:** GA und AdSense werden erst nach Klick geladen

### 3.2 Zweistufige UX

**Stufe 1 — Banner** (`#nadr-banner`, Klasse `.nadr-banner`):
- Erscheint beim ersten Besuch (wenn `localStorage.getItem('nadr_consent_v1') === null`)
- Zeigt kompakten Hinweistext + zwei Buttons
- `z-index: 9000`, `position: fixed; bottom: 0`

**Stufe 2 — Einstellungs-Panel** (`#nadr-settings`, Klasse `.nadr-settings`):
- Öffnet sich bei Klick auf "Einstellungen"
- `z-index: 9100` (liegt über Banner)
- Kein Modal-Overlay — kein Sperren der Seite dahinter
- `max-height: 75vh` (Desktop) / `85vh` (Mobile), scrollbar

### 3.3 HTML-Struktur (vollständig)

```html
<!-- Stufe 1: Banner -->
<div id="nadr-banner" class="nadr-banner" hidden
     role="region" aria-label="Cookie-Hinweis">
  <div class="nadr-banner__inner">
    <p class="nadr-banner__text">
      <strong>Cookies &amp; Datenschutz</strong>
      Wir nutzen Cookies für Analyse und Werbung.
      Technisch notwendige Cookies sind immer aktiv.
    </p>
    <div class="nadr-banner__actions">
      <button class="nadr-btn nadr-btn--ghost"
              id="nadr-open-settings">Einstellungen</button>
      <button class="nadr-btn nadr-btn--primary"
              id="nadr-accept-all">Akzeptieren</button>
    </div>
  </div>
</div>

<!-- Stufe 2: Einstellungs-Panel -->
<div id="nadr-settings" class="nadr-settings" hidden
     role="dialog" aria-modal="true" aria-labelledby="nadr-settings-title">
  <div class="nadr-settings__inner">
    <div class="nadr-settings__head">
      <h2 class="nadr-settings__title"
          id="nadr-settings-title">Cookie-Einstellungen</h2>
      <button class="nadr-settings__close"
              id="nadr-settings-close" aria-label="Schließen">&#x2715;</button>
    </div>
    <div class="nadr-settings__prefs">

      <!-- Essenziell: nicht abwählbar -->
      <div class="nadr-pref">
        <div class="nadr-pref__info">
          <strong class="nadr-pref__name">Essenziell</strong>
          <p class="nadr-pref__desc">
            Für den Betrieb der Website notwendig. Immer aktiv.
          </p>
        </div>
        <span class="nadr-toggle-locked">Immer aktiv</span>
      </div>

      <!-- Google Analytics: opt-in -->
      <div class="nadr-pref">
        <div class="nadr-pref__info">
          <strong class="nadr-pref__name">Google Analytics</strong>
          <p class="nadr-pref__desc">
            Hilft uns zu verstehen, wie Besucher die Website nutzen (anonymisiert).
          </p>
        </div>
        <label class="nadr-toggle" aria-label="Google Analytics">
          <input type="checkbox" id="nadr-chk-analytics">
          <span class="nadr-toggle__track">
            <span class="nadr-toggle__thumb"></span>
          </span>
        </label>
      </div>

      <!-- Google AdSense: opt-in -->
      <div class="nadr-pref">
        <div class="nadr-pref__info">
          <strong class="nadr-pref__name">Werbung (Google AdSense)</strong>
          <p class="nadr-pref__desc">
            Ermöglicht das Einblenden von Werbeanzeigen.
            Ohne Zustimmung keine personalisierten Anzeigen.
          </p>
        </div>
        <label class="nadr-toggle" aria-label="Google AdSense">
          <input type="checkbox" id="nadr-chk-ads">
          <span class="nadr-toggle__track">
            <span class="nadr-toggle__thumb"></span>
          </span>
        </label>
      </div>

    </div>
    <div class="nadr-settings__foot">
      <button class="nadr-btn nadr-btn--secondary"
              id="nadr-save-prefs">Speichern</button>
      <button class="nadr-btn nadr-btn--primary"
              id="nadr-settings-accept-all">Alle akzeptieren</button>
    </div>
  </div>
</div>
```

### 3.4 Button-Hierarchie (visuell)

| Button | Klasse | Funktion |
|---|---|---|
| Akzeptieren | `.nadr-btn--primary` (rot, ausgefüllt) | `acceptAll()` |
| Einstellungen | `.nadr-btn--ghost` (grauer Rand, transparent) | `openSettings()` |
| Alle akzeptieren (Panel) | `.nadr-btn--primary` | `acceptAll()` |
| Speichern (Panel) | `.nadr-btn--secondary` (roter Rand, weiß) | `savePrefs()` |
| Schließen (Panel) | `.nadr-settings__close` (X-Button) | `closeSettings()` |

---

## 4. Consent-Management — Analytics erst nach Zustimmung laden

### 4.1 localStorage-Schema

**Schlüssel:** `nadr_consent_v1`
**Format:** JSON-Objekt

```json
{
  "analytics": true,
  "ads": false
}
```

**Mögliche Zustände:**

| Zustand | `localStorage.getItem('nadr_consent_v1')` |
|---|---|
| Noch keine Entscheidung | `null` → Banner anzeigen |
| Nur Analytics | `{"analytics":true,"ads":false}` |
| Nur Werbung | `{"analytics":false,"ads":true}` |
| Alles akzeptiert | `{"analytics":true,"ads":true}` |
| Alles abgelehnt | `{"analytics":false,"ads":false}` |

### 4.2 Init-Logik (DOMContentLoaded)

```
1. readState() → lese localStorage
2. if state === null:
     showBanner()          ← kein GA, kein AdSense
   else:
     applyState(state)     ← ggf. GA und/oder AdSense laden
```

### 4.3 Zustandsfluss

```
Erster Besuch
  └─► Banner sichtbar
        ├─► [Akzeptieren]
        │     writeState({analytics:true, ads:true})
        │     applyState() → loadGA() + loadAdSense()
        │     hideBanner()
        │
        └─► [Einstellungen]
              openSettings()
              hideBanner(), showSettings()
              Checkboxen: unkontrolliert (kein Pre-checked)
                ├─► [Speichern]
                │     savePrefs() → liest Checkbox-Werte
                │     writeState({analytics:a, ads:d})
                │     applyState()
                │     hideSettings()
                │
                └─► [X / Schließen]
                      closeSettings()
                      if state === null: showBanner()
                      (kein Setzen von Defaults)

Folgebesuche
  └─► readState() !== null → applyState() direkt, kein Banner

Footer-Link "Cookie-Einstellungen"
  └─► href="#nadr-consent"
        → click-Handler → openSettings()
        (kein Seitenreload, öffnet Panel)
```

### 4.4 Widerruf

Der Nutzer kann jederzeit über den Footer-Link "Cookie-Einstellungen" das Panel öffnen, Häkchen entfernen und "Speichern" klicken. `writeState()` überschreibt den alten Wert. Bereits geladene Skripte (GA, AdSense) werden nicht entfernt — sie halten die neue Consent-Mode-Einstellung aber ein, da `updateConsent()` sofort mit `gtag('consent','update',...)` aufgerufen wird.

---

## 5. Google Analytics / Tag Manager — consent-aware Einbindung

### 5.1 Consent Mode v2 — Default im `<head>` (MUSS vor allen anderen Skripten stehen)

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage:    'denied',
    ad_storage:           'denied',
    ad_user_data:         'denied',
    ad_personalization:   'denied',
    wait_for_update:      500
  });
</script>
```

**Wichtig:** Dieser Block muss _vor_ dem `<script async src="...gtag/js...">` und _vor_ dem AdSense-Script stehen. Er setzt alle Signale auf `denied` als sicheren Startzustand.

`wait_for_update: 500` gibt dem Consent-JS 500 ms Zeit, den gespeicherten Zustand zu laden und ggf. auf `granted` zu aktualisieren, bevor Google die Signale auswertet.

### 5.2 GA-Script-Loader (nur nach Zustimmung)

```javascript
function loadGA() {
  if (document.getElementById('nadr-ga')) return; // idempotent
  var s = document.createElement('script');
  s.id    = 'nadr-ga';
  s.async = true;
  s.src   = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_ID);
}
```

GA_ID für NADR: `G-5ECZQF67RP`

### 5.3 Consent-Update nach Nutzerentscheidung

```javascript
function updateConsent(analytics, ads) {
  if (typeof gtag !== 'function') return;
  gtag('consent', 'update', {
    analytics_storage:    analytics ? 'granted' : 'denied',
    ad_storage:           ads       ? 'granted' : 'denied',
    ad_user_data:         ads       ? 'granted' : 'denied',
    ad_personalization:   ads       ? 'granted' : 'denied'
  });
}
```

Reihenfolge: `updateConsent()` wird immer _vor_ `loadGA()` aufgerufen (in `applyState()`).

### 5.4 AdSense — non-blocking im `<head>`

```html
<script async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1362455520155929"
  crossorigin="anonymous"></script>
```

AdSense-Publisher-ID für NADR: `ca-pub-1362455520155929`

Das Script wird async im Head eingebunden (nicht-blockierend). Es respektiert die Consent-Mode-Defaults. Personalisierte Werbung wird nur geschaltet, wenn `ad_personalization: 'granted'` gesetzt ist.

### 5.5 Python-Konstanten in `consent_module.py`

```python
_GA_ID      = "G-5ECZQF67RP"
_ADSENSE_PUB = "ca-pub-1362455520155929"
```

Diese Konstanten werden in `_script_html()` und `consent_head_html()` eingesetzt. Bei Projektwechsel **nur diese zwei Zeilen** anpassen.

---

## 6. Technische Umsetzung

### 6.1 Dateistruktur

```
deploy/
  consent.css              ← Consent-Modul CSS (generiert aus consent_module.py)
  index.html               ← Frontpage
  impressum/index.html
  datenschutzerklaerung/index.html
  nutzungsbedingungen/index.html

import_pipeline/
  consent_module.py        ← Einzige Quelle für Banner-HTML, Panel-HTML, JS, CSS
  static_page_renderer.py  ← Ruft consent_head_html() + consent_body_html() auf
  site_footer.py           ← Footer mit legal_links inkl. "#nadr-consent"
```

### 6.2 Einbindungsreihenfolge im `<head>`

```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>...</title>
  <!-- SEO: canonical, description -->

  <!-- 1. Consent CSS -->
  <link rel="stylesheet" href="/consent.css">

  <!-- 2. Consent Mode v2 defaults (MUSS vor GA/AdSense stehen) -->
  <script>
    window.dataLayer=window.dataLayer||[];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent','default',{
      analytics_storage:'denied',
      ad_storage:'denied',
      ad_user_data:'denied',
      ad_personalization:'denied',
      wait_for_update:500
    });
  </script>

  <!-- 3. AdSense async (respektiert defaults oben) -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXX"
          crossorigin="anonymous"></script>

  <!-- 4. Site CSS -->
  <link rel="stylesheet" href="/global.css">
  <link rel="stylesheet" href="/[page].css">
</head>
```

### 6.3 Einbindungsreihenfolge im `<body>`

```html
<body>
  <!-- 1. Cookie-Banner (direkt nach <body>, hidden) -->
  <!-- 2. Einstellungs-Panel (hidden) -->
  <!-- 3. Consent-JavaScript (inline <script>) -->

  <!-- 4. Site-Header -->
  <!-- 5. <main> Seiteninhalt -->
  <!-- 6. <footer> mit Legal-Links -->
</body>
```

### 6.4 CSS-Klassen-Referenz

| Klasse | Element | Beschreibung |
|---|---|---|
| `.nadr-banner` | `<div>` | Äußerer Banner-Container, `position:fixed; bottom:0; z-index:9000` |
| `.nadr-banner__inner` | `<div>` | Flex-Container, `max-width: var(--content-width)` |
| `.nadr-banner__text` | `<p>` | Hinweistext, `flex:1; min-width:220px` |
| `.nadr-banner__actions` | `<div>` | Button-Gruppe, `flex-shrink:0` |
| `.nadr-settings` | `<div>` | Einstellungs-Panel, `z-index:9100; max-height:75vh` |
| `.nadr-settings__inner` | `<div>` | Inhalts-Wrapper, zentriert |
| `.nadr-settings__head` | `<div>` | Titel + Schließen-Button |
| `.nadr-settings__prefs` | `<div>` | Container für Präferenz-Zeilen |
| `.nadr-pref` | `<div>` | Einzelne Präferenz-Zeile (flex) |
| `.nadr-pref__info` | `<div>` | Name + Beschreibung, `flex:1` |
| `.nadr-pref__name` | `<strong>` | Label-Name |
| `.nadr-pref__desc` | `<p>` | Beschreibungstext |
| `.nadr-toggle-locked` | `<span>` | "Immer aktiv"-Label (rote Schrift) |
| `.nadr-toggle` | `<label>` | Toggle-Switch-Wrapper |
| `.nadr-toggle__track` | `<span>` | Toggle-Track (46×26 px) |
| `.nadr-toggle__thumb` | `<span>` | Toggle-Thumb (18×18 px) |
| `.nadr-settings__foot` | `<div>` | Panel-Footer mit Buttons |
| `.nadr-btn` | `<button>` | Button-Basis |
| `.nadr-btn--primary` | Modifier | Roter Button (Akzeptieren) |
| `.nadr-btn--secondary` | Modifier | Weißer Button mit rotem Rand (Speichern) |
| `.nadr-btn--ghost` | Modifier | Transparenter Button mit grauem Rand (Einstellungen) |

### 6.5 CSS-Variablen (vom Theme vorgegeben)

| Variable | Fallback | Bedeutung |
|---|---|---|
| `--color-accent` | `#d40000` | Akzentfarbe (Rot bei NADR) |
| `--color-text-primary` | `#111` | Haupttextfarbe |
| `--color-text-secondary` | `#666` | Sekundärtextfarbe |
| `--color-border` | `#e5e5e5` | Rahmenfarbe |
| `--content-width` | `1200px` | Maximale Inhaltsbreite |
| `--gutter` | `28px` | Seitlicher Innenabstand |

### 6.6 JavaScript-Variablen

| Variable | Wert (NADR) | Bedeutung |
|---|---|---|
| `GA_ID` | `'G-5ECZQF67RP'` | Google Analytics 4 Measurement ID |
| `AS_PUB` | `'ca-pub-1362455520155929'` | AdSense Publisher ID |
| `KEY` | `'nadr_consent_v1'` | localStorage-Schlüssel |

### 6.7 Öffentliche JS-API

```javascript
window.nadrConsent = { open: openSettings };
```

Ermöglicht das Öffnen des Consent-Panels von außen:
```javascript
window.nadrConsent.open();
```

### 6.8 Generierung aus Python

Das Consent-HTML und CSS wird ausschließlich aus `consent_module.py` generiert:

```python
from import_pipeline.consent_module import (
    consent_head_html,   # → in <head> einfügen
    consent_body_html,   # → direkt nach <body> einfügen
    consent_css,         # → als /consent.css schreiben
)
```

Aufruf in `static_page_renderer.py`:
```python
consent_head_html()   # in _render_base_static_document() → head-Block
consent_body_html()   # in _render_base_static_document() → nach <body>
```

---

## 7. Footer-Links zu Pflichtseiten

### 7.1 Implementierung in `site_footer.py`

```python
legal_links = [
    {"label": "Datenschutzerklärung",  "url": "/datenschutzerklaerung/"},
    {"label": "Impressum",             "url": "/impressum/"},
    {"label": "Nutzungsbedingungen",   "url": "/nutzungsbedingungen/"},
    {"label": "Redaktion",             "url": "/redaktion/"},
    {"label": "Cookie-Einstellungen",  "url": "#nadr-consent"},
]
```

Der Link `href="#nadr-consent"` wird im Consent-JS abgefangen:
```javascript
document.querySelectorAll('a[href="#nadr-consent"]').forEach(function(el) {
  el.addEventListener('click', function(e) {
    e.preventDefault();
    openSettings();
  });
});
```

### 7.2 Footer-Struktur

```html
<footer class="site-footer" aria-label="Footer">
  <div class="site-footer__main">
    <div class="site-footer__inner">
      <!-- Spalte 1: Marke + Beschreibung -->
      <!-- Spalte 2: Rubriken (dynamisch aus Navigation) -->
      <!-- Spalte 3: Service -->
      <!-- Spalte 4: Rechtliches ← Pflichtlinks hier -->
        <nav aria-label="Rechtliches">
          <h2 class="site-footer__title">Rechtliches</h2>
          <ul class="site-footer__list">
            <li><a href="/datenschutzerklaerung/">Datenschutzerklärung</a></li>
            <li><a href="/impressum/">Impressum</a></li>
            <li><a href="/nutzungsbedingungen/">Nutzungsbedingungen</a></li>
            <li><a href="/redaktion/">Redaktion</a></li>
            <li><a href="#nadr-consent">Cookie-Einstellungen</a></li>
          </ul>
        </nav>
    </div>
  </div>
  <div class="site-footer__bottom">
    <p class="site-footer__copyright">© NADR. Alle Rechte vorbehalten.</p>
  </div>
</footer>
```

### 7.3 Anforderung: Sichtbarkeit

Die Pflichtlinks müssen auf **jeder Seite** im Footer sichtbar sein — auch auf der Startseite, auf Kategorie- und Artikelseiten. Dies ist gewährleistet, da `render_site_footer()` in allen Renderern aufgerufen wird.

---

## 8. Checkliste DSGVO-Compliance

### Technische Umsetzung
- [ ] `gtag('consent','default',{...})` steht im `<head>` **vor** allen GA/AdSense-Scripts
- [ ] `wait_for_update: 500` im Default gesetzt
- [ ] Alle Consent-Signale initial auf `'denied'`
- [ ] GA-Script wird **nur** nach `analytics: true` dynamisch geladen (`loadGA()`)
- [ ] AdSense-Script ist async im Head — `ad_personalization` bleibt `'denied'` bis Zustimmung
- [ ] Banner erscheint nur wenn `localStorage.getItem('nadr_consent_v1') === null`
- [ ] Checkboxen im Panel starten **unkontrolliert** (kein Pre-checked)
- [ ] `closeSettings()` setzt **keine Defaults** — kein implizites Ablehnen oder Annehmen
- [ ] `window.nadrConsent.open()` ist global verfügbar
- [ ] Footer-Link `#nadr-consent` öffnet Consent-Panel via JS-Handler

### Seiten & Inhalte
- [ ] Impressum erreichbar unter `/impressum/` mit vollständigen Angaben nach § 5 TMG
- [ ] Datenschutzerklärung erreichbar unter `/datenschutzerklaerung/` mit GA- und AdSense-Abschnitt
- [ ] Nutzungsbedingungen erreichbar unter `/nutzungsbedingungen/`
- [ ] Alle drei Seiten im Footer der gesamten Website verlinkt
- [ ] "Cookie-Einstellungen"-Link im Footer auf jeder Seite vorhanden

### Widerruf
- [ ] Bereits erteilte Einwilligung kann jederzeit über Footer-Link widerrufen werden
- [ ] Nach Widerruf: `gtag('consent','update',{analytics_storage:'denied',...})` wird ausgeführt
- [ ] Datenschutzerklärung erklärt den Widerrufsprozess (localStorage `nadr_consent_v1` löschen)

### Dokumentation
- [ ] Datenschutzerklärung nennt `localStorage`-Schlüssel `nadr_consent_v1`
- [ ] Datenschutzerklärung nennt Google Analytics 4 Measurement ID
- [ ] Datenschutzerklärung verweist auf Google Privacy Policy
- [ ] Datenschutzerklärung nennt Standardvertragsklauseln für USA-Transfer

---

## 9. Anpassung für andere Projekte

Bei Portierung des Consent-Systems auf ein anderes Projekt sind folgende Stellen zu ändern:

### 9.1 Zwingend anzupassen

| Datei | Stelle | Was ändern |
|---|---|---|
| `consent_module.py` | `_GA_ID = "G-XXXXXXXX"` | Google Analytics 4 Measurement ID des neuen Projekts |
| `consent_module.py` | `_ADSENSE_PUB = "ca-pub-XXXXXXXXXX"` | AdSense Publisher ID des neuen Projekts (oder Zeile entfernen wenn kein AdSense) |
| `consent_module.py` | `var KEY='nadr_consent_v1'` in `_script_html()` | Präfix `nadr` durch Projektname ersetzen, z.B. `myprojekt_consent_v1` |
| `site_footer.py` | `legal_links` | URLs und Labels an Projektstruktur anpassen |
| `site_footer.py` | `© NADR. Alle Rechte vorbehalten.` | Urheberrechtshinweis anpassen |
| Impressum-HTML | Kontaktdaten, Name, Adresse | Betreiberdaten des neuen Projekts |
| Datenschutzerklärung | Verantwortlicher, GA-ID, Pub-ID | Alle konkreten Daten aktualisieren |

### 9.2 Optional anzupassen

| Datei | Stelle | Was ändern |
|---|---|---|
| `consent.css` | `--color-accent: #d40000` (Fallback) | Wenn Projektfarbe abweicht |
| Banner-Text | "Wir nutzen Cookies für Analyse und Werbung." | Wenn AdSense nicht verwendet wird |
| Panel-Zeilen | `nadr-pref` für Google Analytics / AdSense | Fehlende Dienste entfernen, neue hinzufügen |
| `static_page_renderer.py` | `_SITE_BASE = "https://www.nadr.de"` | Basis-URL des neuen Projekts |

### 9.3 Wenn kein AdSense

Wenn das neue Projekt kein AdSense verwendet:
1. `consent_head_html()`: AdSense-`<script>`-Tag entfernen
2. `_settings_html()`: `nadr-pref` für "Werbung (Google AdSense)" entfernen
3. `_script_html()`: `loadAdSense()`, `AS_PUB`-Variable und `ads`-Zweig in `applyState()` entfernen
4. `updateConsent()`: `ad_storage`, `ad_user_data`, `ad_personalization` weglassen oder auf `'denied'` fixieren
5. localStorage-Schema: `ads`-Feld entfällt → neuer Schlüssel z.B. `{analytics: true}`

### 9.4 Wenn Google Tag Manager statt direktem GA

Ersetze `loadGA()`:
```javascript
function loadGTM() {
  if (document.getElementById('nadr-gtm')) return;
  var s = document.createElement('script');
  s.id = 'nadr-gtm'; s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(s);
}
```
GTM-Consent-Mode-Integration erfolgt dann über GTM-Trigger-Konfiguration.

### 9.5 localStorage-Schlüssel-Versionierung

Der Suffix `_v1` im Schlüssel `nadr_consent_v1` ermöglicht spätere Breaking Changes:
- Bei Änderung des Consent-Schemas (neue Kategorie hinzufügen): Schlüssel auf `_v2` erhöhen
- Alte `_v1`-Einträge werden dann ignoriert und der Banner erscheint erneut

---

*Generiert auf Basis des tatsächlichen NADR-Quellcodes. Maßgebliche Dateien: `import_pipeline/consent_module.py`, `import_pipeline/static_page_renderer.py`, `import_pipeline/site_footer.py`, `deploy/consent.css`.*
