# SPEC-04 — SEO: Vollständige Suchmaschinenoptimierung für NADR

**Version:** 1.0  
**Datum:** 2026-04-18  
**Projekt:** NADR (www.nadr.de) — statische News-Site  
**Scope:** Alle SEO-Maßnahmen von On-Page bis Google News Indexierung

---

## Inhaltsverzeichnis

1. [Zweck & Anwendungsfall](#1-zweck--anwendungsfall)
2. [On-Page SEO](#2-on-page-seo)
3. [Strukturierte Daten / JSON-LD](#3-strukturierte-daten--json-ld)
4. [Sitemap-System](#4-sitemap-system)
5. [RSS-Feed](#5-rss-feed)
6. [Google News Indexierung — WebSub-Mechanismus](#6-google-news-indexierung--websub-mechanismus)
7. [IndexNow](#7-indexnow)
8. [Google Indexing API (optional)](#8-google-indexing-api-optional)
9. [robots.txt](#9-robotstxt)
10. [.htaccess SEO-Regeln](#10-htaccess-seo-regeln)
11. [Publish-Flow (automatisch bei jedem neuen Beitrag)](#11-publish-flow)
12. [Einmalige Setup-Schritte](#12-einmalige-setup-schritte)
13. [Checkliste](#13-checkliste)
14. [Anpassung für andere Projekte](#14-anpassung-für-andere-projekte)

---

## 1. Zweck & Anwendungsfall

Diese Spec beschreibt alle SEO-Schichten des NADR-Projekts. Die Site verfolgt zwei Ziele:

**Allgemeines SEO (Google Web Search)**
- Vollständige Crawlbarkeit aller Seiten über `sitemap-pages.xml`
- Korrekte kanonische URLs, Weiterleitungsregeln und Cache-Header
- Strukturierte Daten für Rich Results (Google Discover, Sitelinks)

**Google News Indexierung**
- Aufnahme in Google News erfordert: `sitemap-news.xml` (48-h-Fenster), RSS 2.0 Feed mit WebSub-Hub-Deklaration, NewsArticle JSON-LD
- Ziel: neue Artikel innerhalb von Minuten in Google News sichtbar
- Mechanismus: `rss.xml` → WebSub-Ping → hub.google.com → sofortiger Crawl

**Zielgruppe dieser Spec:** Eine KI oder ein Entwickler, der das SEO-System von Grund auf in einem neuen Projekt replizieren soll.

---

## 2. On-Page SEO

Jede generierte HTML-Seite muss die folgenden Meta-Tags im `<head>` enthalten.

### 2.1 Pflicht-Meta-Tags (alle Seiten)

```html
<!-- Encoding und Viewport -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- Titel: Seitenspezifisch + Markenname -->
<title>{{ artikel_titel }} – NADR</title>

<!-- Canonical: immer absolute URL, WWW-Version, Trailing Slash -->
<link rel="canonical" href="https://www.nadr.de/kategorie/slug/">

<!-- Meta Description: aus meta_description → excerpt → ersten 200 Zeichen Content -->
<meta name="description" content="{{ meta_description }}">

<!-- Robots: Standard für indexierbare Seiten -->
<meta name="robots" content="index, follow">
```

### 2.2 Open Graph Tags (alle Seiten)

```html
<meta property="og:type"        content="article">  <!-- homepage: website -->
<meta property="og:title"       content="{{ artikel_titel }}">
<meta property="og:description" content="{{ meta_description }}">
<meta property="og:url"         content="https://www.nadr.de/kategorie/slug/">
<meta property="og:site_name"   content="NADR">
<meta property="og:locale"      content="de_DE">
<!-- Bild: min. 1200×630 px, JPG bevorzugt (kein SVG — Google ignoriert SVGs) -->
<meta property="og:image"       content="https://www.nadr.de/wp-content/uploads/...jpg">
<meta property="og:image:width"  content="1200">
<meta property="og:image:height" content="675">
```

### 2.3 Twitter Card Tags

```html
<meta name="twitter:card"        content="summary_large_image">
<meta name="twitter:title"       content="{{ artikel_titel }}">
<meta name="twitter:description" content="{{ meta_description }}">
<meta name="twitter:image"       content="https://www.nadr.de/wp-content/uploads/...jpg">
```

### 2.4 Robots-Meta für Nicht-indexierbare Seiten

Impressum, Datenschutz, Paginierung ab Seite 2:

```html
<meta name="robots" content="noindex, follow">
```

### 2.5 Fallback-Bild

Wenn kein Featured Image vorhanden ist oder der Pfad mit `queue://` beginnt (lokaler Queue-Pfad, keine öffentliche CDN-URL), wird das generische Fallback-Bild verwendet:

```
https://www.nadr.de/wp-content/uploads/2025/06/Bild-Image-1.-Juni-2025-07_43_05-1200x675.jpg
```

Anforderungen: min. 1200 px Breite, JPEG oder PNG, kein SVG.

### 2.6 Beschreibungs-Fallback-Kette

Die Meta-Description wird in dieser Priorität aufgelöst (implementiert in `schema_markup.py → _resolve_description()`):

1. `meta_description` (explizit gesetztes Feld)
2. `excerpt` (Artikel-Teaser)
3. Erste ~200 Zeichen des HTML-Content (HTML-Tags werden gestrippt, Satzendes bevorzugt)

---

## 3. Strukturierte Daten / JSON-LD

Implementiert in: `import_pipeline/schema_markup.py`

Alle JSON-LD-Blöcke werden als `<script type="application/ld+json">` inline in den `<head>` geschrieben. Kein Microdata.

### 3.1 NewsArticle (Post-Seiten)

Funktion: `news_article_json_ld(post_context)`

```json
{
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": "Titel, max. 110 Zeichen (Wortgrenze)",
  "url": "https://www.nadr.de/kategorie/slug/",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.nadr.de/kategorie/slug/"
  },
  "datePublished": "2025-06-01T07:00:00",
  "dateModified":  "2025-06-01T07:00:00",
  "author": {
    "@type": "Person",
    "name": "Redaktion"
  },
  "publisher": {
    "@type": "Organization",
    "name": "NADR",
    "url": "https://www.nadr.de",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.nadr.de/[logo-pfad]"
    }
  },
  "image": [
    "https://www.nadr.de/wp-content/uploads/...jpg",
    { "@type": "ImageObject", "url": "https://www.nadr.de/wp-content/uploads/...jpg" }
  ],
  "description": "meta_description oder excerpt oder Content-Extrakt",
  "articleSection": "Kategoriename"
}
```

**Feldregeln:**

| Feld | Quelle | Regel |
|---|---|---|
| `headline` | `post_context["title"]` | Wortgrenz-Kürzung bei 110 Zeichen, `…` wird angehängt |
| `url` | `post_context["url"]` | Absolute URL, muss mit `mainEntityOfPage["@id"]` identisch sein |
| `datePublished` | `post_context["created_at"]` | Format: `YYYY-MM-DDTHH:MM:SS` (ohne Timezone-Suffix im JSON-LD) |
| `dateModified` | `post_context["modified_at"]` → Fallback auf `created_at` | Gleiches Format |
| `author` | fest: `Person / Redaktion` | Kein per-Artikel-Autor im Datensatz |
| `publisher` | globaler `_PUBLISHER`-Block | Wiederverwendet in allen Typen |
| `image` | Featured Media CDN-URL → Fallback-JPEG | Array: URL-String + ImageObject (maximale Parser-Kompatibilität) |
| `description` | Fallback-Kette (s. 2.6) | Optional; wird weggelassen wenn alle Quellen leer |
| `articleSection` | `post_context["category"]["name"]` | Optional |

**Wichtig:** `mainEntityOfPage["@id"]` muss exakt mit der kanonischen URL übereinstimmen. Abweichungen verhindern Rich Results.

### 3.2 BreadcrumbList (Post- und Kategorie-Seiten)

Funktion: `breadcrumb_json_ld(items)`

`items` ist eine geordnete Liste von `(name, url_or_None)`. Das letzte Element hat `url = None` (aktuelle Seite).

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://www.nadr.de/" },
    { "@type": "ListItem", "position": 2, "name": "Iran-Krieg",  "item": "https://www.nadr.de/iran-krieg/" },
    { "@type": "ListItem", "position": 3, "name": "Artikel-Titel" }
  ]
}
```

Aufruf-Beispiel für einen Post:

```python
from import_pipeline.schema_markup import breadcrumb_json_ld

html = breadcrumb_json_ld([
    ("Startseite", "https://www.nadr.de/"),
    (category_name, f"https://www.nadr.de/{category_slug}/"),
    (post_title, None),
])
```

### 3.3 Organization (Homepage)

Funktion: `organization_json_ld()`

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "NADR",
  "url": "https://www.nadr.de",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.nadr.de/[logo-pfad]"
  }
}
```

Nur auf der Homepage einbinden. Keine erfundenen Felder (kein `sameAs`, keine Adresse, keine Telefonnummer), da Google fehlende Daten besser toleriert als falsche.

---

## 4. Sitemap-System

Implementiert in: `import_pipeline/sitemap_generator.py`

Drei XML-Dateien, alle im Deploy-Root (`artifacts/`):

```
sitemap.xml          ← Sitemap Index (Einstiegspunkt für Crawler)
sitemap-news.xml     ← Google News Sitemap (nur Artikel ≤ 48 h alt)
sitemap-pages.xml    ← Vollständiger URL-Satz
```

### 4.1 sitemap.xml (Sitemap Index)

Referenziert beide Child-Sitemaps. `<lastmod>` ist der Zeitpunkt der letzten Generierung (Europe/Berlin, W3C ISO 8601 mit numerischem UTC-Offset).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://www.nadr.de/sitemap-news.xml</loc>
    <lastmod>2025-06-01T09:00:00+02:00</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://www.nadr.de/sitemap-pages.xml</loc>
    <lastmod>2025-06-01T09:00:00+02:00</lastmod>
  </sitemap>
</sitemapindex>
```

### 4.2 sitemap-news.xml (Google News Sitemap)

**Google-Grenzen:** max. 1 000 URLs, nur Artikel mit `publication_date` innerhalb der letzten 48 Stunden.

Namespace: `xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
  <url>
    <loc>https://www.nadr.de/iran-krieg/angriff-auf-hafen/</loc>
    <news:news>
      <news:publication>
        <news:name>NADR</news:name>
        <news:language>de</news:language>
      </news:publication>
      <news:publication_date>2025-06-01T07:00:00+02:00</news:publication_date>
      <news:title>Angriff auf Hafen — Hintergründe</news:title>
    </news:news>
  </url>
</urlset>
```

**Logik:**
- Cutoff: `now - 48h` (Europe/Berlin)
- Sortierung: neueste Artikel zuerst
- Datum-Format: W3C ISO 8601 mit UTC-Offset (z.B. `+02:00`), nicht UTC `Z`
- Artikel älter als 48 h werden automatisch nicht mehr aufgenommen; Google entfernt sie dann aus dem News-Index

### 4.3 sitemap-pages.xml (Vollständige Seiten)

**Google-Grenze:** max. 50 000 URLs pro Sitemap-Datei.

Reihenfolge der URL-Einträge:

1. **Statische Seiten** (Homepage zuerst):
   | URL | changefreq | priority |
   |---|---|---|
   | `/` | `hourly` | `1.0` |
   | `/schlagzeilen/` | `hourly` | `0.9` |
   | `/impressum/` | `yearly` | `0.3` |
   | `/datenschutz/` | `yearly` | `0.3` |
   | `/autoren_profil.html` | `monthly` | `0.3` |

2. **Aktive Kategorie-Index-Seiten** (nur wenn ≥1 Artikel vorhanden):
   - `changefreq: daily`, `priority: 0.7`
   - `<lastmod>`: Datum des neuesten Artikels in der Kategorie

3. **Artikel-Seiten** (neueste zuerst):
   - `changefreq: monthly`, `priority: 0.8`
   - `<lastmod>`: Publikationsdatum

### 4.4 Queue-Manifest-Integration

Neue Artikel, die über die Content-Queue veröffentlicht werden, ohne dass ein vollständiger Site-Build läuft, werden in `output_dir/queue_manifest.json` eingetragen:

```python
from import_pipeline.sitemap_generator import append_to_queue_manifest

append_to_queue_manifest(
    output_dir   = Path("artifacts/httpdocs"),
    title        = "Artikel-Titel",
    url          = "https://www.nadr.de/kategorie/slug/",
    created_at   = "2025-06-01 09:00:00",
    image_url    = "https://cdn.nadr.de/...",
    image_alt    = "Alt-Text",
    category_slug= "iran-krieg",
    excerpt      = "Kurztext...",
    slug         = "angriff-auf-hafen",
)
```

`generate_sitemaps()` liest dieses Manifest automatisch ein und mergt es mit den Haupt-Posts. Deduplizierung erfolgt nach URL (Haupt-DB hat Vorrang).

### 4.5 Aktualisierung der Sitemaps

```python
from import_pipeline.sitemap_generator import generate_sitemaps

counts = generate_sitemaps(
    posts      = posts_in_order,      # aus posts.json "items"
    categories = categories_in_order, # aus categories.json "items"
    output_dir = Path("artifacts/httpdocs"),
)
# Rückgabe: {"news_urls": N, "pages_urls": M}
```

Wird aufgerufen: bei jedem vollständigen Site-Build und nach jeder Queue-Veröffentlichung.

---

## 5. RSS-Feed

Implementiert in: `import_pipeline/rss_generator.py`

**Datei:** `rss.xml` im Deploy-Root  
**Format:** RSS 2.0 mit Atom-Namespace  
**Anzahl Artikel:** 25 (neueste zuerst)  
**Merging:** Queue-Manifest + Haupt-Posts, Deduplizierung nach URL

### 5.1 Feed-Struktur

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
     xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>NADR</title>
    <link>https://www.nadr.de/</link>
    <description>Nachrichten, Hintergründe und regionale Themen im Überblick.</description>
    <language>de</language>
    <lastBuildDate>Sun, 01 Jun 2025 09:00:00 +0200</lastBuildDate>
    <!-- Self-Referenz (Atom-Standard) -->
    <atom:link href="https://www.nadr.de/rss.xml" rel="self" type="application/rss+xml"/>
    <!-- WebSub Hub-Deklaration — zwingend für Google News via PubSubHubbub -->
    <atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>

    <item>
      <title>Angriff auf Hafen — Hintergründe</title>
      <link>https://www.nadr.de/iran-krieg/angriff-auf-hafen/</link>
      <guid isPermaLink="true">https://www.nadr.de/iran-krieg/angriff-auf-hafen/</guid>
      <pubDate>Sun, 01 Jun 2025 07:00:00 +0200</pubDate>
      <description>Kurztext des Artikels...</description>
    </item>
    <!-- ... 24 weitere Items -->
  </channel>
</rss>
```

**Datum-Format:** RFC 822 (`%a, %d %b %Y %H:%M:%S %z`)

**Hub-Link:** `<atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>` ist die Voraussetzung dafür, dass Google News den Feed als WebSub-fähig erkennt. Ohne diese Zeile kein automatisches Google-News-Ping.

---

## 6. Google News Indexierung — WebSub-Mechanismus

Implementiert in: `import_pipeline/rss_generator.py → ping_websub()`

### 6.1 Funktionsprinzip

```
Neuer Artikel publiziert
        │
        ▼
rss.xml wird neu generiert (mit neuem Item)
        │
        ▼
POST → https://pubsubhubbub.appspot.com/
  hub.mode = publish
  hub.url  = https://www.nadr.de/rss.xml
        │
        ▼
Hub benachrichtigt alle Subscriber (inkl. Googlebot-News)
        │
        ▼
Googlebot-News crawlt rss.xml → erkennt neuen Artikel
        │
        ▼
Googlebot crawlt Artikel-URL → Google News Aufnahme (typ. < 10 min)
```

### 6.2 Code (exakt wie implementiert)

```python
import urllib.parse
import urllib.request

_FEED_URL    = "https://www.nadr.de/rss.xml"
_HUB_URL     = "https://pubsubhubbub.appspot.com/"
_PING_TIMEOUT = 10  # Sekunden

def ping_websub() -> None:
    payload = urllib.parse.urlencode({
        "hub.mode": "publish",
        "hub.url":  _FEED_URL,
    }).encode("utf-8")

    req = urllib.request.Request(
        _HUB_URL,
        data=payload,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=_PING_TIMEOUT) as resp:
            status = resp.status
        if status in (200, 204):
            print(f"WebSub ping accepted (HTTP {status})")
        else:
            print(f"WebSub ping returned unexpected HTTP {status}")
    except Exception as exc:
        print(f"WebSub ping failed (non-fatal): {exc}")
```

**Erwartete Antwort:** HTTP 204 No Content (Erfolg), alternativ 200.

**Fehlerbehandlung:** Nicht-fatal — ein Netzwerk-Timeout verhindert nicht die Veröffentlichung. Fehler werden geloggt.

### 6.3 Voraussetzungen für Google News

| Voraussetzung | Wo konfiguriert |
|---|---|
| `<atom:link rel="hub" .../>` im Feed | `rss_generator.py`, Zeile im `<channel>`-Block |
| `sitemap-news.xml` in Google Search Console eingetragen | Einmalig, s. Abschnitt 12 |
| NewsArticle JSON-LD auf Artikel-Seiten | `schema_markup.py` |
| Site in Google News Publisher Center registriert | Einmalig, s. Abschnitt 12 |

---

## 7. IndexNow

Implementiert in: `import_pipeline/rss_generator.py → ping_indexnow()`

### 7.1 Was ist IndexNow?

IndexNow ist ein Open-Source-Protokoll, das Suchmaschinen (Bing, Yandex, Seznam) sofort über neue oder geänderte URLs informiert. **Google nimmt NICHT an IndexNow teil** — für Google gilt WebSub (s. Abschnitt 6) bzw. die Google Indexing API (s. Abschnitt 8).

### 7.2 Key und Verifikationsdatei

**Key:** `2995a162dc76f45a798c128c8fc0980d`

**Verifikationsdatei:** muss unter dieser URL erreichbar sein:
```
https://www.nadr.de/2995a162dc76f45a798c128c8fc0980d.txt
```

**Inhalt der Datei:** Nur der Key selbst (keine weiteren Zeichen):
```
2995a162dc76f45a798c128c8fc0980d
```

Die Datei liegt im Projekt unter `deploy/2995a162dc76f45a798c128c8fc0980d.txt`.

### 7.3 Ping-Logik (exakt wie implementiert)

```python
import json
import urllib.request

_INDEXNOW_KEY  = "2995a162dc76f45a798c128c8fc0980d"
_INDEXNOW_URL  = "https://api.indexnow.org/indexnow"
_PING_TIMEOUT  = 10

def ping_indexnow(article_url: str) -> None:
    host = "www.nadr.de"
    payload = json.dumps({
        "host":        host,
        "key":         _INDEXNOW_KEY,
        "keyLocation": f"https://www.nadr.de/{_INDEXNOW_KEY}.txt",
        "urlList":     [article_url],
    }, ensure_ascii=False).encode("utf-8")

    req = urllib.request.Request(
        _INDEXNOW_URL,
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=_PING_TIMEOUT) as resp:
            status = resp.status
        print(f"IndexNow ping HTTP {status} — url: {article_url}")
    except Exception as exc:
        print(f"IndexNow ping failed (non-fatal): {exc}")
```

**Erwartete Antwort-Codes:**

| Code | Bedeutung |
|---|---|
| 202 | Akzeptiert, wird gecrawlt |
| 200 | URL bereits bekannt |
| 422 | URL gehört nicht zum deklarierten Host |
| 429 | Rate-Limit erreicht |

### 7.4 Einschränkung

IndexNow informiert Bing, Yandex, Seznam — nicht Google. Für Google sind WebSub (Abschnitt 6) und die Google Indexing API (Abschnitt 8) zuständig.

---

## 8. Google Indexing API (optional)

### 8.1 Was und warum

Die Google Indexing API erlaubt es, Artikel-URLs direkt an Google zu melden und einen sofortigen Indexierungs-Request auszulösen. Sie ist **nur für JobPosting- und BroadcastEvent-Seiten offiziell unterstützt**, wird aber von Google für News-Sites inoffiziell akzeptiert, wenn die Site in Google News aufgenommen ist.

**Warum optional:** Die API erfordert ein Service Account Setup in der Google Cloud Console und setzt voraus, dass die Site eine aktive Google Search Console Property besitzt. Der Implementierungsaufwand ist nicht trivial.

**300€-Hürde:** Ohne Google-Adsense- oder Google-Ads-Konto mit einer Mindestausgabe von ca. 300 € wird die Google Indexing API für News-Sites häufig mit Quota 0 geliefert. Die API ist dann zwar technisch eingerichtet, sendet aber 429-Fehler. Diese Hürde ist dokumentiert aber nicht offiziell bestätigt — empirischer Befund aus dem NADR-Projekt.

### 8.2 Setup-Anleitung

1. **Google Cloud Console:** Neues Projekt anlegen oder bestehendes Projekt verwenden
2. **Indexing API aktivieren:** `APIs & Services → Library → "Web Search Indexing API" aktivieren`
3. **Service Account anlegen:** `IAM & Admin → Service Accounts → Create Service Account`
   - Name: z.B. `nadr-indexing`
   - Rolle: keine (reicht für API-Zugriff)
4. **JSON-Key erzeugen:** Service Account → Keys → Add Key → JSON → herunterladen
5. **Search Console Property:** Den Service Account per E-Mail als Eigentümer der Search Console Property hinzufügen: `Search Console → Einstellungen → Nutzer und Berechtigungen → Hinzufügen`
6. **Umgebungsvariable setzen:**
   ```bash
   export GOOGLE_APPLICATION_CREDENTIALS="/pfad/zu/service-account.json"
   ```
7. **Aufruf über `google_indexing.py`:**
   ```python
   from import_pipeline.google_indexing import request_indexing
   request_indexing("https://www.nadr.de/kategorie/slug/")
   ```

### 8.3 API-Endpunkt (manuell, ohne SDK)

```python
import json
import urllib.request

# Requires: google-auth library or manual JWT signing
# POST https://indexing.googleapis.com/v3/urlNotifications:publish
# Authorization: Bearer {access_token}

payload = json.dumps({
    "url": "https://www.nadr.de/kategorie/slug/",
    "type": "URL_UPDATED",  # oder URL_DELETED
}).encode("utf-8")
```

### 8.4 Quota

- Standardkontingent: 200 Requests/Tag
- Bei aktiver Monetarisierung: bis zu 20 000 Requests/Tag beantragbar

---

## 9. robots.txt

**Datei:** `deploy/robots.txt`

### 9.1 Mindestinhalt

```
User-agent: *
Allow: /

Sitemap: https://www.nadr.de/sitemap.xml
Sitemap: https://www.nadr.de/sitemap-news.xml
```

**Regeln:**
- Beide Sitemaps referenzieren: `sitemap.xml` (Index) und `sitemap-news.xml` (direkt, für Google News Crawler)
- Kein `Disallow` ohne konkreten Grund — statische Sites haben selten Bereiche, die gecrawlt werden sollten
- Kein Crawl-Delay setzen — verlangsamt Google-Crawl ohne Nutzen

### 9.2 Optionale Erweiterungen

Wenn dynamische Suche oder Admin-Bereiche existieren:

```
User-agent: *
Allow: /
Disallow: /search/
Disallow: /wp-admin/

Sitemap: https://www.nadr.de/sitemap.xml
Sitemap: https://www.nadr.de/sitemap-news.xml
```

---

## 10. .htaccess SEO-Regeln

**Datei:** `deploy/.htaccess` (Apache-Server)

### 10.1 HTTPS-Enforcement

```apache
RewriteEngine On

# HTTP → HTTPS (301)
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### 10.2 WWW-Enforcement (non-www → www)

```apache
# non-www → www (301)
RewriteCond %{HTTP_HOST} !^www\. [NC]
RewriteRule ^ https://www.%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

**Wichtig:** Canonical URL muss mit dem erzwungenen Hostnamen übereinstimmen. NADR verwendet `www.nadr.de` — alle Canonical-Tags und JSON-LD-URLs müssen `https://www.nadr.de/...` verwenden.

### 10.3 Trailing Slash (Verzeichnis-URLs)

```apache
# Trailing Slash für Verzeichnisse erzwingen (verhindert Duplicate Content)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !/$
RewriteRule ^ %{REQUEST_URI}/ [L,R=301]
```

Ausnahme: Dateiendungen wie `.html`, `.xml`, `.txt`, `.jpg` dürfen keinen Trailing Slash bekommen:

```apache
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !\.[a-zA-Z]{2,4}$
RewriteCond %{REQUEST_URI} !/$
RewriteRule ^ %{REQUEST_URI}/ [L,R=301]
```

### 10.4 Cache-Control

```apache
<IfModule mod_expires.c>
  ExpiresActive On

  # HTML: kurzes Caching (News-Site, Inhalte ändern sich häufig)
  ExpiresByType text/html "access plus 1 hour"

  # Statische Assets: langes Caching
  ExpiresByType text/css                  "access plus 1 year"
  ExpiresByType application/javascript    "access plus 1 year"
  ExpiresByType image/jpeg                "access plus 1 year"
  ExpiresByType image/png                 "access plus 1 year"
  ExpiresByType image/webp                "access plus 1 year"
  ExpiresByType image/svg+xml             "access plus 1 year"

  # Sitemaps und RSS: kurzes Caching
  ExpiresByType application/xml           "access plus 1 hour"
  ExpiresByType text/xml                  "access plus 1 hour"
</IfModule>

<IfModule mod_headers.c>
  # Verhindert Caching von HTML durch CDNs (News-Aktualität)
  <FilesMatch "\.(html|htm)$">
    Header set Cache-Control "public, max-age=3600, must-revalidate"
  </FilesMatch>
</IfModule>
```

---

## 11. Publish-Flow

Was passiert automatisch bei jedem neuen Beitrag (Queue-Publish-Sequenz):

```
1. Artikel wird in Content-Queue eingetragen
        │
        ▼
2. QueuePublisher generiert HTML-Datei des Artikels
   (mit NewsArticle JSON-LD, BreadcrumbList, Meta-Tags)
        │
        ▼
3. append_to_queue_manifest() → queue_manifest.json aktualisiert
        │
        ▼
4. generate_rss() → rss.xml neu generiert (25 neueste Artikel)
        │
        ▼
5. generate_sitemaps() → alle 3 Sitemaps neu generiert
   (sitemap-news.xml: Artikel erscheint wenn created_at ≤ 48h)
        │
        ▼
6. ping_websub() → POST zu pubsubhubbub.appspot.com
   → hub.google.com crawlt rss.xml → erkennt neuen Artikel
        │
        ▼
7. ping_indexnow(article_url) → POST zu api.indexnow.org
   → Bing/Yandex/Seznam werden informiert
        │
        ▼
8. (Optional) request_indexing(article_url) via Google Indexing API
   → direkter Google-Crawl-Request
```

**Zeitrahmen bis zur Sichtbarkeit:**
- Google News (via WebSub): typ. 2–15 Minuten
- Google Web Search (organisch): typ. 24–72 Stunden
- Bing (via IndexNow): typ. 1–4 Stunden

---

## 12. Einmalige Setup-Schritte

### 12.1 Google Search Console

1. `https://search.google.com/search-console` öffnen
2. Property hinzufügen: URL-Präfix `https://www.nadr.de/`
3. Verifizierung: HTML-Datei-Methode (Datei in Deploy-Root legen) oder DNS-TXT-Eintrag
4. Sitemaps einreichen:
   - `sitemap.xml` (Index — reicht meist)
   - `sitemap-news.xml` (zusätzlich explizit einreichen für Google News)

### 12.2 Google News Publisher Center

1. `https://publishercenter.google.com/` öffnen
2. Publication hinzufügen: `www.nadr.de`
3. Sprache: Deutsch, Land: Deutschland
4. RSS-Feed eintragen: `https://www.nadr.de/rss.xml`
5. Verifizierung über Search Console Property (müssen verbunden sein)
6. Inhaltsrichtlinien akzeptieren (redaktioneller Content erforderlich)

**Hinweis:** Google News Publisher Center ist Pflicht für Google News-Aufnahme. WebSub allein genügt nicht.

### 12.3 IndexNow-Verifikation

Die Datei `deploy/2995a162dc76f45a798c128c8fc0980d.txt` muss nach dem Deploy erreichbar sein:

```bash
curl https://www.nadr.de/2995a162dc76f45a798c128c8fc0980d.txt
# Erwartete Ausgabe: 2995a162dc76f45a798c128c8fc0980d
```

### 12.4 WebSub-Registrierung (einmalig, empfohlen)

Obwohl Pings ohne vorherige Registrierung funktionieren (unverified publish), ist eine Registrierung als Hub-Subscriber stabiler:

```bash
curl -X POST https://pubsubhubbub.appspot.com/ \
  -d "hub.callback=https://www.nadr.de/rss.xml" \
  -d "hub.mode=subscribe" \
  -d "hub.topic=https://www.nadr.de/rss.xml"
```

In der Praxis reicht der direkte `publish`-Ping ohne Subscription für Google News aus.

---

## 13. Checkliste

### On-Page

- [ ] `<title>` auf jeder Seite: Artikel-Titel + ` – NADR`
- [ ] `<link rel="canonical">` auf jeder Seite: absolute URL, www, Trailing Slash
- [ ] `<meta name="description">` auf jeder Seite (Fallback-Kette aktiv)
- [ ] Open Graph Tags auf allen Seiten
- [ ] Kein SVG als OG-Image oder JSON-LD-Image

### Strukturierte Daten

- [ ] NewsArticle JSON-LD auf allen Artikel-Seiten
- [ ] BreadcrumbList auf Artikel- und Kategorie-Seiten
- [ ] Organization JSON-LD auf der Homepage
- [ ] `mainEntityOfPage["@id"]` = kanonische URL (exakt identisch)
- [ ] `headline` max. 110 Zeichen
- [ ] Test: [Google Rich Results Test](https://search.google.com/test/rich-results)

### Sitemaps

- [ ] `sitemap.xml` erreichbar unter `https://www.nadr.de/sitemap.xml`
- [ ] `sitemap-news.xml` erreichbar und enthält nur Artikel ≤ 48 h
- [ ] `sitemap-pages.xml` enthält alle Kategorien und Artikel
- [ ] Beide Sitemaps in Search Console eingereicht
- [ ] Kein 404 für Sitemap-URLs

### RSS & Pings

- [ ] `rss.xml` erreichbar und valide (RSS 2.0 Validator)
- [ ] `<atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>` im Feed
- [ ] WebSub-Ping nach jedem Publish: HTTP 204 erwartet
- [ ] IndexNow-Key-Datei erreichbar: HTTP 200 erwartet
- [ ] IndexNow-Ping nach jedem Publish: HTTP 202 erwartet

### robots.txt & .htaccess

- [ ] `robots.txt` erreichbar, enthält beide Sitemap-Referenzen
- [ ] HTTP → HTTPS Redirect funktioniert (301)
- [ ] non-www → www Redirect funktioniert (301)
- [ ] Trailing Slash Redirect für Verzeichnis-URLs (301)
- [ ] Cache-Control Header korrekt gesetzt

### Search Console & Publisher Center

- [ ] Search Console Property verifiziert
- [ ] Beide Sitemaps in Search Console eingereicht
- [ ] Google News Publisher Center: Publication erstellt, RSS-Feed eingetragen
- [ ] IndexNow-Verifikationsdatei-URL erreichbar

---

## 14. Anpassung für andere Projekte

Um dieses SEO-System für ein anderes Projekt zu replizieren, müssen folgende Konstanten angepasst werden:

### In `sitemap_generator.py`

```python
_SITE_BASE   = "https://www.DOMAIN.de"   # Basis-URL mit Schema und www
_PUBLICATION = "PUBLIKATIONSNAME"         # Name der Publikation (für Google News)
_LANGUAGE    = "de"                       # ISO 639-1 Sprachcode

# Statische Seiten anpassen:
_STATIC_PAGES = [
    {"url": "/",          "changefreq": "hourly", "priority": "1.0"},
    # ... weitere projektspezifische Seiten
]
```

### In `rss_generator.py`

```python
_SITE_BASE    = "https://www.DOMAIN.de"
_FEED_URL     = f"{_SITE_BASE}/rss.xml"
_INDEXNOW_KEY = "NEUER-KEY"              # Neu generieren: uuid4() ohne Bindestriche
```

### IndexNow-Key generieren

```python
import uuid
new_key = uuid.uuid4().hex  # z.B. "a1b2c3d4e5f6..."
print(new_key)
# → Datei {new_key}.txt im Deploy-Root anlegen, Inhalt = new_key
```

### In `schema_markup.py`

```python
_SITE_BASE      = "https://www.DOMAIN.de"
_PUBLISHER_NAME = "PUBLIKATIONSNAME"
_FALLBACK_IMAGE_URL = "https://www.DOMAIN.de/pfad/zum/fallback-1200x675.jpg"
```

### robots.txt

```
User-agent: *
Allow: /

Sitemap: https://www.DOMAIN.de/sitemap.xml
Sitemap: https://www.DOMAIN.de/sitemap-news.xml
```

### .htaccess

`nadr.de` durch `DOMAIN.de` ersetzen in den Rewrite-Regeln.

### Einmalige externe Schritte

1. Google Search Console: neue Property für `www.DOMAIN.de`
2. Google News Publisher Center: neue Publication
3. IndexNow: Verifikationsdatei deployen, erster Ping
4. (Optional) Google Cloud Service Account für Indexing API

---

*Ende SPEC-04 — SEO*
