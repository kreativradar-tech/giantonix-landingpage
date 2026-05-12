# SPEC-06 — Deployment

**Projekt:** NADR (nadr.de)
**Version:** 1.0
**Datum:** 2026-04-18
**Zweck:** Eine KI oder ein Entwickler soll anhand dieser Spec die statische NADR-Site auf dem Apache/Plesk-Produktionsserver deployen und warten können.

---

## 1. Zweck & Stack

NADR wird als **vollständig statische Site** ausgeliefert. Es gibt keinen Application-Server, keine Datenbank und keine serverseitigen Skripte zur Laufzeit der Website. Die gesamte Logik läuft beim Build lokal; das Ergebnis ist ein Ordner mit HTML-, CSS-, XML- und Bilddateien.

| Ebene | Technologie |
|---|---|
| Hoster | Plesk-Managed Hosting (Strato o.ä.) |
| Webserver | Apache 2.4 |
| Konfiguration | `.htaccess` (pro Verzeichnis) |
| Deployment | SCP / SSH |
| Laufzeit-Prozess | Python 3 Queue-Worker (Cron via Plesk) |
| Build | Python 3, lokal |

Das Deployment-Verfahren ist **push-basiert**: Dateien werden lokal gebaut und dann per SCP auf den Server übertragen. Kein CI/CD-System ist zwingend erforderlich.

---

## 2. Server-Voraussetzungen

### 2.1 Zugangsdaten

| Parameter | Wert |
|---|---|
| Host | `81.88.23.8` |
| SSH-User | `nadr.de_7bfajwslc7o` |
| SSH-Key | `~/.ssh/id_ed25519` |
| Web-Root | `/var/www/vhosts/nadr.de/httpdocs/` |
| Pipeline-Ordner | `/var/www/vhosts/nadr.de/pipeline/` |
| Content-Queue | `/var/www/vhosts/nadr.de/content_queue/` |
| Plesk-Gruppe | `psacln` |

### 2.2 Erforderliche Apache-Module

Die `.htaccess` setzt folgende Module voraus. Fehlt eines, werden die betroffenen Abschnitte stillschweigend ignoriert (Apache-Default), was zu Performance- oder Sicherheitslücken führt.

| Modul | Zweck | Direktiven in `.htaccess` |
|---|---|---|
| `mod_rewrite` | URL-Rewrites, Redirects, Canonical | `RewriteEngine`, `RewriteRule`, `RewriteCond` |
| `mod_deflate` | GZIP-Kompression | `AddOutputFilterByType DEFLATE …` |
| `mod_expires` | Browser-Caching via `Expires`-Header | `ExpiresActive`, `ExpiresByType` |
| `mod_headers` | Security-Header, Cache-Control-Header | `Header always set …`, `Header set …` |
| `mod_setenvif` | Kompression für bereits gepackte Dateien überspringen | `SetEnvIfNoCase` |

Aktivierung prüfen (als root oder via Plesk-Shell):

```bash
apache2ctl -M | grep -E 'rewrite|deflate|expires|headers|setenvif'
```

Alle fünf Module müssen in der Ausgabe erscheinen (`rewrite_module`, `deflate_module`, `expires_module`, `headers_module`, `setenvif_module`).

### 2.3 Verzeichnisstruktur auf dem Server

```
/var/www/vhosts/nadr.de/
├── httpdocs/                  ← Web-Root (Apache DocumentRoot)
│   ├── .htaccess
│   ├── index.html
│   ├── 404.html
│   ├── global.css
│   ├── sitemap.xml
│   ├── rss.xml
│   ├── wp-content/uploads/    ← Medien aus WordPress-Backup
│   ├── {kategorie-slug}/
│   │   ├── index.html
│   │   ├── page/{n}/index.html
│   │   └── {beitrag-slug}/index.html
│   └── …
├── pipeline/
│   ├── export/                ← JSON-Exportdaten (posts.json, categories.json …)
│   ├── scripts/
│   │   └── run_queue.py       ← Queue-Worker-Skript
│   └── queue.log              ← Laufzeit-Log des Workers
└── content_queue/             ← Eingangsordner für neue Artikel (JSON-Dateien)
```

---

## 3. Lokaler Build-Prozess

Der Build läuft in **zwei Schritten** und muss in dieser Reihenfolge ausgeführt werden:

### Schritt 1 — `build_site.py`

Rendert alle Seiten aus den lokal vorliegenden Export-Daten (`artifacts/ap8/export/`) und schreibt das Ergebnis nach `artifacts/phase_9_7a/`.

```bash
cd "/Users/gianni/Documents/IT Projekte/NADR"
python3 scripts/build_site.py
```

**Was dieser Schritt erzeugt (8 Teilschritte):**

| Schritt | Ausgabe |
|---|---|
| 0/8 | `header.html`, `footer.html` (SSI-Fragmente) |
| 1/8 | 9 CSS-Dateien (`global.css`, `consent.css`, `post_page.css`, …) |
| 2/8 | `index.html` (Startseite) |
| 3/8 | `schlagzeilen/index.html` |
| 4/8 | Statische Seiten (Impressum, Datenschutz, Nutzungsbedingungen, Redaktion) |
| 5/8 | Kategorieseiten mit Paginierung (`{slug}/index.html`, `{slug}/page/{n}/index.html`) |
| 6/8 | Alle Beitragsseiten (`{kat-slug}/{beitrag-slug}/index.html`) |
| 7/8 | `404.html`, `sitemap.xml`, `sitemap-news.xml`, `sitemap-pages.xml` |
| 8/8 | `rss.xml` |

Ausgabepfad: `artifacts/phase_9_7a/`

### Schritt 2 — `create_deploy.py`

Bereitet den finalen Deploy-Ordner vor. Kopiert die gerenderten Seiten und fügt die Medien aus dem WordPress-Backup hinzu.

```bash
python3 scripts/create_deploy.py
```

**Was dieser Schritt tut (4 Teilschritte):**

1. Löscht den vorhandenen `deploy/`-Ordner und kopiert `artifacts/phase_9_7a/` vollständig nach `deploy/`.
2. Repariert kaputte relative Bildpfade in HTML-Dateien:
   `../../Alteseite_Referenz/Newssite_Wordpress/wp-content/uploads/` → `/wp-content/uploads/`
3. Extrahiert alle eindeutigen `/wp-content/uploads/…`-Referenzen aus den HTML-Dateien.
4. Kopiert nur die tatsächlich referenzierten Bilder aus dem lokalen WordPress-Backup (`Alteseite_Referenz/Newssite_Wordpress/wp-content/uploads/`) in `deploy/wp-content/uploads/`.

Fehlende Bilder (Referenzen ohne lokale Quelldatei) werden in `deploy_missing_images.txt` protokolliert.

Ausgabepfad: `deploy/`

### Voraussetzungen für den lokalen Build

```
artifacts/ap8/export/posts.json          ← Beitrags-Export
artifacts/ap8/export/categories.json     ← Kategorie-Export
artifacts/ap8_1/export/                  ← Statische-Seiten-Export
Alteseite_Referenz/Newssite_Wordpress/wp-content/uploads/   ← Medien-Backup
```

---

## 4. `.htaccess` — alle Regeln erklärt

Die Datei `deploy/.htaccess` wird unverändert in den Web-Root übertragen und steuert alle serverseitigen Verhaltensweisen. Sie ist in sieben Abschnitte gegliedert.

### 4.1 Directory-Optionen

```apache
Options -Indexes -MultiViews
```

- `-Indexes`: Verhindert, dass Apache automatisch ein Dateiverzeichnis anzeigt, wenn keine `index.html` vorhanden ist.
- `-MultiViews`: Verhindert Content-Negotiation (Apache würde sonst z.B. `/seite` durch Suche nach `seite.html` auflösen, was Konflikte mit den Rewrite-Regeln erzeugt).

### 4.2 Fehlerseiten

```apache
ErrorDocument 404 /404.html
```

Alle 404-Fehler werden auf die lokal gerenderte `404.html` umgeleitet. Der HTTP-Status bleibt `404` (kein Redirect).

### 4.3 Datei-Zugriffssicherheit

```apache
<FilesMatch "\.(json|log|env|ini)$">
    Require all denied
</FilesMatch>
<Files ".htaccess">
    Require all denied
</Files>
```

Blockiert direkten HTTP-Zugriff auf sensible Dateitypen. Gilt insbesondere für JSON-Dateien im `pipeline/`-Ordner, falls dieser versehentlich im Web-Root landet, sowie für die `.htaccess` selbst.

**Wichtig:** Die `Require all denied`-Direktive benötigt Apache 2.4. Unter Apache 2.2 müsste `Order deny,allow` / `Deny from all` verwendet werden.

### 4.4 Security-Header

```apache
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options  "nosniff"
    Header always set X-Frame-Options         "SAMEORIGIN"
    Header always set X-XSS-Protection        "1; mode=block"
    Header always set Referrer-Policy         "strict-origin-when-cross-origin"
</IfModule>
```

| Header | Schutz |
|---|---|
| `X-Content-Type-Options: nosniff` | Verhindert MIME-Type-Sniffing durch Browser |
| `X-Frame-Options: SAMEORIGIN` | Verhindert Einbettung der Site in fremde `<iframe>`-Tags (Clickjacking) |
| `X-XSS-Protection: 1; mode=block` | Legacy-XSS-Filter für ältere Browser |
| `Referrer-Policy` | Sendet beim Verlassen der Site nur Origin, keine vollständige URL |

`always` stellt sicher, dass die Header auch bei Fehlerantworten (z.B. 404) gesetzt werden.

### 4.5 GZIP-Kompression

```apache
<IfModule mod_deflate.c>
    <IfModule mod_setenvif.c>
        SetEnvIfNoCase Request_URI
            \.(?:gif|jpe?g|png|webp|ico|gz|zip|bz2|svgz|mp4|mov|avi)$
            no-gzip dont-vary
    </IfModule>
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/json
    AddOutputFilterByType DEFLATE image/svg+xml
</IfModule>
```

- Der `SetEnvIfNoCase`-Block setzt die Umgebungsvariable `no-gzip` für bereits komprimierte Binärformate — Apache überspringt dann die DEFLATE-Filterung für diese Dateien.
- Komprimiert werden: HTML, Text, CSS, JavaScript, JSON, SVG.
- Nicht komprimiert werden: Bilder (JPEG, PNG, WebP, GIF, ICO), Video (MP4, MOV, AVI), bereits gepackte Archive (GZ, ZIP, BZ2, SVGZ).

### 4.6 Browser-Caching

Die Caching-Strategie ist zweigeteilt: `mod_expires` setzt den `Expires`-Header, `mod_headers` überschreibt mit explizitem `Cache-Control`.

```apache
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpeg   "access plus 1 year"
    ExpiresByType image/png    "access plus 1 year"
    ExpiresByType image/webp   "access plus 1 year"
    ExpiresByType font/woff2   "access plus 1 year"
    …
    ExpiresByType text/css                "access plus 1 month"
    ExpiresByType application/javascript  "access plus 1 month"
    ExpiresByType text/html               "access plus 5 minutes"
</IfModule>
```

```apache
<FilesMatch "\.(jpe?g|png|webp|gif|svg|ico|woff2?)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\.(css|js)$">
    Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
<FilesMatch "\.html$">
    Header set Cache-Control "no-cache, must-revalidate"
</FilesMatch>
```

**Strategie nach Dateityp:**

| Typ | Dauer | Begründung |
|---|---|---|
| Bilder, Fonts | 1 Jahr / `immutable` | URL ändert sich nie für denselben Inhalt (WordPress-Upload-Pfade sind stabil) |
| CSS, JS | 1 Monat | Können sich ohne Dateinamen-Änderung ändern, daher kein `immutable` |
| HTML | 5 Minuten / `no-cache, must-revalidate` | Inhalt ändert sich häufig; Browser soll bei jedem Besuch neu validieren |

`immutable` signalisiert modernen Browsern, dass die Datei bei gleicher URL niemals neu geprüft werden muss — eliminiert bedingte GET-Anfragen während der Cache-Laufzeit.

### 4.7 Rewrite-Regeln (Reihenfolge ist kritisch)

Alle Rewrite-Regeln stehen innerhalb von `<IfModule mod_rewrite.c>`. Die Reihenfolge bestimmt, welche Regel zuerst feuert. Ein `[L]`-Flag beendet die Verarbeitung für die aktuelle Anfrage.

#### Regel 1 — Custom 301-Redirects (Legacy-URLs)

```apache
RewriteRule ^sitemap/?$ /sitemap.xml [R=301,L,NC]
RewriteRule ^ein-knorriger/?$ https://www.nadr.de/region/… [R=301,L,NC]
… (ca. 40 weitere Einträge)
```

- Kommen **vor** der Canonical-Regel, damit jeder Redirect in einem einzigen HTTP-Hop aufgelöst wird (nicht zwei Hops: erst Legacy→HTTP+noWWW, dann Canonical→HTTPS+WWW).
- `[NC]` = case-insensitive.
- `/?$` = URL mit oder ohne abschließenden Slash wird gefangen.
- Zielpfade, die auf `https://www.nadr.de/…` zeigen, überspringen die nachfolgenden Canonical- und Trailing-Slash-Regeln wegen `[L]`.

#### Regel 2 — Canonical: HTTPS + WWW erzwingen

```apache
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\. [NC]
RewriteRule ^ https://www.nadr.de%{REQUEST_URI} [R=301,L]
```

- Ein kombinierter Redirect: feuert wenn HTTPS aus ist **oder** `www.` fehlt.
- Löst beide Fälle (`http://nadr.de/x` und `http://www.nadr.de/x` und `https://nadr.de/x`) in einem einzigen Hop auf.

#### Regel 3 — Trailing Slash erzwingen

```apache
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !/$
RewriteRule ^ %{REQUEST_URI}/ [R=301,L]
```

- Nur für virtuelle Pfade (keine echten Dateien wie `.css`, `.js`, `.png`).
- `https://www.nadr.de/artikel-slug` → `https://www.nadr.de/artikel-slug/`

#### Regel 4 — Internes Rewrite zu `index.html`

```apache
RewriteRule ^$ index.html [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^(.+)/$ $1/index.html [L]
```

- Kein Redirect (kein `R=`-Flag) — der Browser sieht weiterhin die saubere URL.
- `https://www.nadr.de/` → liefert `index.html` aus.
- `https://www.nadr.de/kategorie/artikel/` → liefert `kategorie/artikel/index.html` aus.

---

## 5. SSH/SCP Deployment

### 5.1 SSH-Key-Setup (einmalig)

```bash
# Öffentlichen Schlüssel anzeigen (falls noch nicht vorhanden, erst generieren)
cat ~/.ssh/id_ed25519.pub

# SSH-Key auf dem Server hinterlegen
ssh-copy-id -i ~/.ssh/id_ed25519.pub nadr.de_7bfajwslc7o@81.88.23.8

# Verbindung testen
ssh -i ~/.ssh/id_ed25519 nadr.de_7bfajwslc7o@81.88.23.8 "echo OK"
```

Falls `ssh-copy-id` nicht verfügbar ist:

```bash
cat ~/.ssh/id_ed25519.pub | ssh nadr.de_7bfajwslc7o@81.88.23.8 \
  "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"
```

SSH-Config-Eintrag für bequemen Zugriff (in `~/.ssh/config` eintragen):

```
Host nadr
    HostName 81.88.23.8
    User nadr.de_7bfajwslc7o
    IdentityFile ~/.ssh/id_ed25519
    ServerAliveInterval 60
```

Danach reicht: `ssh nadr` bzw. `scp … nadr:/var/www/vhosts/nadr.de/httpdocs/`

### 5.2 Vollständiges Deployment (rsync)

`rsync` ist dem reinen `scp` vorzuziehen, da es nur geänderte Dateien überträgt und atomarer ist:

```bash
rsync -avz --delete \
  --exclude='.DS_Store' \
  --exclude='*.py' \
  "/Users/gianni/Documents/IT Projekte/NADR/deploy/" \
  nadr.de_7bfajwslc7o@81.88.23.8:/var/www/vhosts/nadr.de/httpdocs/
```

| Flag | Bedeutung |
|---|---|
| `-a` | Archiv-Modus (rekursiv, Berechtigungen, Timestamps erhalten) |
| `-v` | Verbose |
| `-z` | Kompression während Übertragung |
| `--delete` | Auf dem Server gelöschte Dateien auch löschen (Sync-Richtung: lokal → Server) |
| `--exclude` | macOS-Metadateien und Python-Skripte nicht übertragen |

**Achtung:** `--delete` entfernt Dateien auf dem Server, die lokal nicht existieren. Vor dem ersten Einsatz `--dry-run` testen:

```bash
rsync -avz --delete --dry-run \
  "/Users/gianni/Documents/IT Projekte/NADR/deploy/" \
  nadr.de_7bfajwslc7o@81.88.23.8:/var/www/vhosts/nadr.de/httpdocs/
```

### 5.3 Fallback: SCP (ohne rsync)

```bash
scp -r -i ~/.ssh/id_ed25519 \
  "/Users/gianni/Documents/IT Projekte/NADR/deploy/." \
  nadr.de_7bfajwslc7o@81.88.23.8:/var/www/vhosts/nadr.de/httpdocs/
```

SCP überträgt immer alle Dateien und unterstützt kein `--delete`. Für große Deployments ist rsync deutlich effizienter.

---

## 6. Erstes Deployment — Einmalige Einrichtung

Die folgende Checkliste muss beim allerersten Deployment einmalig abgearbeitet werden.

### Checkliste

```
[ ] 1. SSH-Key hinterlegt (siehe Abschnitt 5.1)
[ ] 2. SSH-Verbindung getestet: ssh nadr "echo OK"
[ ] 3. Apache-Module geprüft: mod_rewrite, mod_deflate, mod_expires, mod_headers, mod_setenvif
[ ] 4. Web-Root-Verzeichnis existiert: /var/www/vhosts/nadr.de/httpdocs/
[ ] 5. Pipeline-Verzeichnis angelegt:
       ssh nadr "mkdir -p /var/www/vhosts/nadr.de/pipeline/scripts"
[ ] 6. Content-Queue-Verzeichnis angelegt:
       ssh nadr "mkdir -p /var/www/vhosts/nadr.de/content_queue"
[ ] 7. Export-Daten auf den Server übertragen (Erstbefüllung):
       scp -r artifacts/ap8/export/ nadr:/var/www/vhosts/nadr.de/pipeline/export/
[ ] 8. Queue-Worker-Skript hochgeladen:
       scp scripts/run_queue.py nadr:/var/www/vhosts/nadr.de/pipeline/scripts/
[ ] 9. Shell-Wrapper hochgeladen:
       scp scripts/run_queue_server.sh nadr:/var/www/vhosts/nadr.de/pipeline/
[  ] 10. Shell-Wrapper ausführbar gemacht:
        ssh nadr "chmod +x /var/www/vhosts/nadr.de/pipeline/run_queue_server.sh"
[ ] 11. Plesk-Cron eingerichtet (siehe Abschnitt 8)
[ ] 12. Vollständiges erstes Deployment ausgeführt (build_site.py + create_deploy.py + rsync)
[ ] 13. .htaccess korrekt übertragen (prüfen: curl -I https://www.nadr.de/ → HTTP/2 200)
[ ] 14. HTTPS + WWW-Redirect geprüft: curl -I http://nadr.de/ → 301 zu https://www.nadr.de/
[ ] 15. 404-Seite geprüft: curl -I https://www.nadr.de/nicht-vorhanden/ → 404
[ ] 16. GZIP geprüft: curl -H "Accept-Encoding: gzip" -I https://www.nadr.de/ → Content-Encoding: gzip
[ ] 17. Caching-Header geprüft: curl -I https://www.nadr.de/global.css → Cache-Control: public, max-age=2592000
```

---

## 7. Inkrementelles Deployment

### 7.1 Nur geänderte HTML-Dateien übertragen

Bei kleineren Änderungen (z.B. einzelne Artikel aktualisiert) muss nicht der gesamte Deploy-Ordner übertragen werden. `rsync` erkennt geänderte Dateien automatisch anhand von Timestamp und Dateigröße.

```bash
# Nur HTML-Dateien synchronisieren (schnell)
rsync -avz --delete \
  --include='*.html' \
  --include='*/' \
  --exclude='*' \
  "/Users/gianni/Documents/IT Projekte/NADR/deploy/" \
  nadr.de_7bfajwslc7o@81.88.23.8:/var/www/vhosts/nadr.de/httpdocs/
```

### 7.2 Queue-basierte Publizierung (Inkrementeller Content-Push)

Neue Artikel können ohne vollständigen Rebuild direkt über die Queue auf dem Server publiziert werden. Der Ablauf:

1. Lokal eine Artikel-JSON-Datei in `content_queue/` ablegen.
2. Die Datei auf den Server übertragen:

```bash
scp "/Users/gianni/Documents/IT Projekte/NADR/content_queue/artikel-slug.json" \
  nadr.de_7bfajwslc7o@81.88.23.8:/var/www/vhosts/nadr.de/content_queue/
```

3. Der Plesk-Cron ruft alle 5 Minuten `run_queue_server.sh` auf, der `run_queue.py` startet.
4. `run_queue.py` liest die JSON-Datei aus `content_queue/`, rendert die Seiten und schreibt sie direkt in `httpdocs/`.
5. Die verarbeitete Datei wird aus `content_queue/` entfernt.

**Umgebungsvariablen des Queue-Workers (gesetzt in `run_queue_server.sh`):**

| Variable | Wert |
|---|---|
| `NADR_QUEUE_ROOT` | `/var/www/vhosts/nadr.de/content_queue` |
| `NADR_EXPORT_DIR` | `/var/www/vhosts/nadr.de/pipeline/export` |
| `NADR_OUTPUT_DIR` | `/var/www/vhosts/nadr.de/httpdocs` |

### 7.3 Export-Daten aktualisieren

Wenn neue Kategorien oder Strukturänderungen im Export enthalten sind:

```bash
rsync -avz \
  "/Users/gianni/Documents/IT Projekte/NADR/artifacts/ap8/export/" \
  nadr.de_7bfajwslc7o@81.88.23.8:/var/www/vhosts/nadr.de/pipeline/export/
```

---

## 8. Queue-Server — Einrichtung, Start und Überwachung

### 8.1 Cron via Plesk einrichten

Im Plesk-Panel unter **Websites & Domains → nadr.de → Geplante Aufgaben** einen neuen Cron-Eintrag anlegen:

```
Ausführungsintervall: */5 * * * *  (alle 5 Minuten)
Befehl:               /var/www/vhosts/nadr.de/pipeline/run_queue_server.sh
```

Alternativ direkt via SSH in der Crontab des Hosting-Users:

```bash
ssh nadr "crontab -l"   # vorhandene Einträge prüfen
ssh nadr "crontab -e"   # Editor öffnen
```

Eintrag hinzufügen:

```cron
*/5 * * * * /var/www/vhosts/nadr.de/pipeline/run_queue_server.sh
```

### 8.2 Queue-Worker manuell starten (Test)

```bash
ssh nadr "/var/www/vhosts/nadr.de/pipeline/run_queue_server.sh"
```

### 8.3 Log überwachen

```bash
# Log live verfolgen
ssh nadr "tail -f /var/www/vhosts/nadr.de/pipeline/queue.log"

# Letzte 50 Zeilen anzeigen
ssh nadr "tail -n 50 /var/www/vhosts/nadr.de/pipeline/queue.log"

# Nach Fehlern suchen
ssh nadr "grep -i 'error\|fehler\|exception' /var/www/vhosts/nadr.de/pipeline/queue.log"
```

### 8.4 Log rotieren

Das Log `queue.log` wächst unbegrenzt, wenn keine Rotation eingerichtet ist. Manuelle Rotation:

```bash
ssh nadr "mv /var/www/vhosts/nadr.de/pipeline/queue.log \
             /var/www/vhosts/nadr.de/pipeline/queue.log.$(date +%Y%m%d) && \
          touch /var/www/vhosts/nadr.de/pipeline/queue.log"
```

Automatisch via `logrotate` (Datei `/etc/logrotate.d/nadr-queue` auf dem Server anlegen, erfordert root):

```
/var/www/vhosts/nadr.de/pipeline/queue.log {
    weekly
    rotate 4
    compress
    missingok
    notifempty
}
```

### 8.5 Queue-Verzeichnis überwachen

```bash
# Wie viele Dateien warten noch in der Queue?
ssh nadr "ls -la /var/www/vhosts/nadr.de/content_queue/"

# Ist der Worker gerade aktiv?
ssh nadr "ps aux | grep run_queue"
```

---

## 9. Typische Fehler & Lösungen

### 9.1 `.htaccess`-Regeln greifen nicht

**Symptom:** URLs ohne `www` werden nicht redirectet, GZIP fehlt, Security-Header fehlen.

**Ursachen und Lösungen:**

```bash
# 1. AllowOverride prüfen — muss "All" oder mindestens "FileInfo Options" sein
ssh nadr "grep -r 'AllowOverride' /etc/apache2/ 2>/dev/null || \
          grep -r 'AllowOverride' /etc/httpd/ 2>/dev/null"
# Wenn "None": Plesk-Support kontaktieren oder VirtualHost-Konfiguration anpassen

# 2. .htaccess korrekt übertragen?
ssh nadr "cat /var/www/vhosts/nadr.de/httpdocs/.htaccess | head -5"

# 3. Apache-Syntax prüfen
ssh nadr "apache2ctl -t 2>&1 || apachectl -t 2>&1"
```

### 9.2 Redirect-Schleife (Infinite Redirect Loop)

**Symptom:** Browser zeigt "ERR_TOO_MANY_REDIRECTS".

**Ursache:** Der Proxy oder Load-Balancer vor Apache terminiert SSL, Apache sieht aber `HTTPS=off` und redirectet endlos.

**Lösung:** In der `.htaccess` die Canonical-Regel um eine Prüfung des `X-Forwarded-Proto`-Headers erweitern:

```apache
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
[OR]
RewriteCond %{HTTP_HOST} !^www\. [NC]
RewriteRule ^ https://www.nadr.de%{REQUEST_URI} [R=301,L]
```

### 9.3 Bilder werden nicht angezeigt (404 auf `/wp-content/uploads/…`)

**Symptom:** HTML lädt, aber Bilder fehlen.

**Ursache A:** `create_deploy.py` konnte das WordPress-Backup nicht finden.
```bash
# Lokal prüfen
ls "/Users/gianni/Documents/IT Projekte/NADR/Alteseite_Referenz/Newssite_Wordpress/wp-content/uploads/"
# Falls leer: WordPress-Backup-Ordner wiederherstellen
```

**Ursache B:** Bilder wurden nicht hochgeladen.
```bash
# Auf dem Server prüfen
ssh nadr "ls /var/www/vhosts/nadr.de/httpdocs/wp-content/uploads/ | head -20"
# Falls leer: Bilder-Ordner separat hochladen
rsync -avz \
  "/Users/gianni/Documents/IT Projekte/NADR/deploy/wp-content/" \
  nadr.de_7bfajwslc7o@81.88.23.8:/var/www/vhosts/nadr.de/httpdocs/wp-content/
```

**Ursache C:** Fehlende Bilder (aus WordPress-Backup nicht vorhanden) — in `deploy_missing_images.txt` nachschlagen.

### 9.4 Queue-Worker läuft nicht

**Symptom:** Neue JSON-Dateien in `content_queue/` werden nicht verarbeitet.

```bash
# Cron aktiv?
ssh nadr "crontab -l | grep queue"

# Worker manuell starten und Ausgabe prüfen
ssh nadr "/var/www/vhosts/nadr.de/pipeline/run_queue_server.sh"

# Python verfügbar?
ssh nadr "which python3 && python3 --version"

# Pfade korrekt?
ssh nadr "ls /var/www/vhosts/nadr.de/pipeline/scripts/run_queue.py"
```

### 9.5 Berechtigungsfehler (403 Forbidden)

**Symptom:** Bestimmte Dateien oder Verzeichnisse geben 403 zurück.

```bash
# Dateiberechtigungen prüfen
ssh nadr "ls -la /var/www/vhosts/nadr.de/httpdocs/ | head -20"

# Dateien müssen für Apache lesbar sein (mindestens 644, Verzeichnisse 755)
ssh nadr "find /var/www/vhosts/nadr.de/httpdocs -type f -not -perm -o+r"
ssh nadr "find /var/www/vhosts/nadr.de/httpdocs -type d -not -perm -o+x"

# Besitzer prüfen (Plesk: oft nadr.de_7bfajwslc7o:psacln)
ssh nadr "stat /var/www/vhosts/nadr.de/httpdocs/index.html"
```

### 9.6 `build_site.py` schlägt fehl

**Symptom:** Fehlermeldung `FEHLER: artifacts/ap8/export nicht gefunden`.

```bash
# Export-Verzeichnis prüfen
ls "/Users/gianni/Documents/IT Projekte/NADR/artifacts/ap8/export/"
ls "/Users/gianni/Documents/IT Projekte/NADR/artifacts/ap8_1/export/"

# Falls fehlend: AP8-Export neu generieren (Vorstufe zu build_site.py)
```

---

## 10. Deployment-Checkliste (Routine)

Diese Checkliste ist bei jedem vollständigen Deployment abzuarbeiten:

```
Vorbereitung:
[ ] Lokale Änderungen abgeschlossen und gespeichert
[ ] Git-Status geprüft: git status
[ ] Export-Daten aktuell (artifacts/ap8/export/ enthält den neuesten Stand)

Lokaler Build:
[ ] python3 scripts/build_site.py  — fehlerfrei durchgelaufen
[ ] python3 scripts/create_deploy.py  — fehlerfrei durchgelaufen
[ ] deploy_missing_images.txt geprüft (ggf. Bilder manuell beschaffen)
[ ] deploy/ enthält .htaccess: ls deploy/.htaccess

Transfer:
[ ] rsync --dry-run ausgeführt und Ausgabe geprüft
[ ] rsync (produktiv) ausgeführt

Verifikation auf dem Server:
[ ] curl -sI https://www.nadr.de/ | grep "HTTP"          → 200 OK
[ ] curl -sI http://nadr.de/ | grep "Location"           → https://www.nadr.de/
[ ] curl -sI https://nadr.de/ | grep "Location"          → https://www.nadr.de/
[ ] curl -sI https://www.nadr.de/404-test | grep "HTTP"  → 404
[ ] curl -sI https://www.nadr.de/ | grep "Content-Encoding" → gzip
[ ] curl -sI https://www.nadr.de/global.css | grep "Cache-Control" → max-age=2592000
[ ] curl -sI https://www.nadr.de/ | grep "X-Content-Type-Options" → nosniff
[ ] Sitemap erreichbar: curl -sI https://www.nadr.de/sitemap.xml → 200
[ ] RSS erreichbar: curl -sI https://www.nadr.de/rss.xml → 200
[ ] Stichprobe: einen Artikel im Browser öffnen, Bild laden prüfen
```

---

## 11. Anpassung für andere Projekte

### 11.1 Anderer Apache/Plesk-Server

1. In `scripts/create_deploy.py` die Pfadvariablen am Dateianfang anpassen:
   ```python
   BASE        = Path("/Pfad/zum/Projekt")
   PHASE_DIR   = BASE / "artifacts/phase_9_7a"
   WP_UPLOADS  = BASE / "Pfad/zum/wp-content/backup"
   DEPLOY_DIR  = BASE / "deploy"
   ```

2. In `scripts/run_queue_server.sh` die Serverumgebungsvariablen anpassen:
   ```bash
   export NADR_QUEUE_ROOT="/var/www/vhosts/andere-domain.de/content_queue"
   export NADR_EXPORT_DIR="/var/www/vhosts/andere-domain.de/pipeline/export"
   export NADR_OUTPUT_DIR="/var/www/vhosts/andere-domain.de/httpdocs"
   ```

3. In der `.htaccess` alle Vorkommen von `nadr.de` durch die neue Domain ersetzen (Canonical-Redirect und Legacy-Redirects).

### 11.2 Anderer Hoster ohne Plesk

- Cron ohne Plesk: `crontab -e` direkt auf dem Server (SSH-Zugang mit Cron-Berechtigung erforderlich).
- Web-Root kann abweichen: z.B. `~/public_html/` bei Shared Hosting oder `/srv/www/` bei eigenem Server.
- SSH-User ist üblicherweise ein normaler Unix-User ohne das Plesk-Namensschema.

### 11.3 nginx statt Apache

Die `.htaccess`-Regeln sind Apache-spezifisch und funktionieren nicht mit nginx. Äquivalente nginx-Konfiguration für die wichtigsten Regeln:

```nginx
server {
    listen 80;
    server_name nadr.de www.nadr.de;
    return 301 https://www.nadr.de$request_uri;
}

server {
    listen 443 ssl;
    server_name nadr.de;
    return 301 https://www.nadr.de$request_uri;
}

server {
    listen 443 ssl;
    server_name www.nadr.de;
    root /var/www/vhosts/nadr.de/httpdocs;
    index index.html;

    # Trailing Slash + index.html-Auflösung
    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }

    # GZIP
    gzip on;
    gzip_types text/html text/css application/javascript application/json image/svg+xml;

    # Caching
    location ~* \.(jpg|jpeg|png|webp|gif|svg|ico|woff2?)$ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
    location ~* \.(css|js)$ {
        expires 1M;
        add_header Cache-Control "public, max-age=2592000";
    }

    # Security-Header
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # 404
    error_page 404 /404.html;

    # Dateizugriff blockieren
    location ~* \.(json|log|env|ini)$ { deny all; }
    location = /.htaccess { deny all; }
}
```

**Wichtig bei nginx:** `try_files` übernimmt die Aufgabe der Rewrite-Regeln 3 und 4 aus der `.htaccess`. Die Legacy-301-Redirects müssen als separate `rewrite`-Direktiven in den `server`-Block eingetragen werden.

### 11.4 Statisches Hosting ohne SSH (z.B. Netlify, GitHub Pages)

- Build-Prozess (Schritte 1 und 2) bleibt identisch.
- Statt rsync/SCP: Deployment über CLI-Tool des Hosters oder Git-Push in ein Deployment-Branch.
- `.htaccess` entfällt; stattdessen hoster-spezifische Konfigurationsdateien (`_redirects` bei Netlify, `_headers` bei Cloudflare Pages).
- Queue-Worker entfällt; inkrementelle Publizierung muss über CI/CD oder manuellen Rebuild erfolgen.

---

---

## 12. Secrets & Konfiguration

Dieser Abschnitt listet alle Werte, die projektspezifisch sind und bei einer Wiederverwendung des Setups für ein anderes Projekt zwingend geändert werden müssen. Viele dieser Werte sind derzeit hart kodiert — das nachfolgende Unterkapitel zeigt, wie sie sicher über Umgebungsvariablen eingebunden werden können.

### 12.1 Tabelle aller projektspezifischen Konstanten

| Datei | Variable / Konstante | Aktueller Wert (maskiert) | Beschreibung |
|---|---|---|---|
| `import_pipeline/rss_generator.py` | `_INDEXNOW_KEY` | `2995a162...980d` | IndexNow-API-Schlüssel; wird an Bing und andere IndexNow-Engines übermittelt, damit neue URLs sofort gecrawlt werden |
| `import_pipeline/rss_generator.py` | `_SITE_BASE` | `https://www.nadr.de` | Basis-URL der Site; wird in RSS-Feed, Sitemap und IndexNow-Pings verwendet |
| `import_pipeline/google_indexing.py` | `GOOGLE_INDEXING_KEY_FILE` | *(leer; via Env-Var)* | Absoluter Pfad zur Service-Account-JSON-Datei für die Google Indexing API; bereits via `os.environ.get` einlesbar (Env-Var: `GOOGLE_INDEXING_KEY_FILE`) |
| `import_pipeline/consent_module.py` | `_GA_ID` | `G-5ECZ...67RP` | Google Analytics 4 Measurement-ID; erscheint im `<script>`-Tag jeder generierten HTML-Seite |
| `import_pipeline/consent_module.py` | `_ADSENSE_PUB` | `ca-pub-136...5929` | Google AdSense Publisher-ID; erscheint im AdSense-`<script>`-Tag und im Auto-Ads-Snippet |
| `deploy/2995a162dc76f45a798c128c8fc0980d.txt` | *(Dateiname = Key)* | `2995a162...980d` | IndexNow-Verifikationsdatei im Web-Root; Dateiname und Inhalt müssen mit `_INDEXNOW_KEY` übereinstimmen |

**Hinweis zur Verifikationsdatei:** IndexNow verlangt, dass unter `https://{domain}/{key}.txt` eine Datei erreichbar ist, die den Key als einzigen Inhalt enthält. Wird `_INDEXNOW_KEY` geändert, muss die alte Datei in `deploy/` gelöscht und eine neue mit dem neuen Key-Namen angelegt werden — und anschließend per rsync auf den Server übertragen werden.

---

### 12.2 Empfehlung: Umgebungsvariablen statt Hart-Kodierung

Statt Werte direkt im Quellcode zu hinterlegen, sollten sie aus einer `.env`-Datei oder aus echten Umgebungsvariablen gelesen werden. Das ermöglicht separate Konfigurationen für Entwicklung und Produktion, ohne den Quellcode zu ändern.

**Empfohlenes Muster (Python):**

```python
# Am Anfang der jeweiligen Datei — vor den Konstanten
import os
from pathlib import Path

# Optional: .env-Datei laden, wenn python-dotenv installiert ist
try:
    from dotenv import load_dotenv
    load_dotenv(Path(__file__).parent.parent / ".env")
except ImportError:
    pass  # python-dotenv nicht installiert — Env-Vars müssen extern gesetzt sein

# Konstanten aus Umgebungsvariablen lesen, Fallback auf bisherige Werte
_SITE_BASE    = os.environ.get("NADR_SITE_BASE",    "https://www.nadr.de")
_INDEXNOW_KEY = os.environ.get("NADR_INDEXNOW_KEY", "")   # kein Fallback — muss gesetzt sein
_GA_ID        = os.environ.get("NADR_GA_ID",        "")
_ADSENSE_PUB  = os.environ.get("NADR_ADSENSE_PUB",  "")

GOOGLE_INDEXING_KEY_FILE: str = os.environ.get("GOOGLE_INDEXING_KEY_FILE", "")
```

**Beispiel `.env`-Datei** (liegt im Projekt-Root, wird nie in Git eingecheckt):

```dotenv
# NADR — lokale Konfiguration (NICHT committen)
NADR_SITE_BASE=https://www.nadr.de
NADR_INDEXNOW_KEY=2995a162dc76f45a798c128c8fc0980d
NADR_GA_ID=G-5ECZQF67RP
NADR_ADSENSE_PUB=ca-pub-1362455520155929
GOOGLE_INDEXING_KEY_FILE=/Users/gianni/Documents/IT Projekte/NADR/secrets/nadr-indexing-service-account.json
```

**Installation von python-dotenv** (falls noch nicht vorhanden):

```bash
pip install python-dotenv
```

---

### 12.3 Was NICHT in Git committen

Die folgenden Einträge gehören in die `.gitignore` des Projekts:

```gitignore
# Secrets & lokale Konfiguration
.env
.env.local
.env.*.local
secrets/
*.json.key

# Google Service Account Key (falls außerhalb von secrets/ abgelegt)
*-service-account.json
*-serviceaccount.json

# IndexNow-Key-Datei (enthält den Key im Klartext)
# Ausnahme: sie muss im deploy/-Ordner liegen und per rsync übertragen werden,
# aber das deploy/-Verzeichnis ist ohnehin Build-Artefakt und sollte ebenfalls
# nicht in Git eingecheckt sein.
deploy/

# macOS-Metadateien
.DS_Store

# Python
__pycache__/
*.pyc
*.pyo
```

**Kritische Regel:** Der Google-Service-Account-JSON-Key gibt uneingeschränkten API-Zugriff auf das verknüpfte Google-Cloud-Projekt. Wird er versehentlich gepusht, muss er sofort in der Google Cloud Console unter IAM → Service Accounts → Keys widerrufen und ein neuer Key erstellt werden.

---

### 12.4 Sichere Übergabe zwischen Entwicklern

Bei einem Entwicklerwechsel oder beim Onboarding eines neuen Teammitglieds müssen die folgenden Werte außerhalb von Git übergeben werden (z.B. via verschlüsseltem Passwortmanager, 1Password-Shared-Vault oder Signal):

| Wert | Wo hinterlegt | Übergabeformat |
|---|---|---|
| `NADR_INDEXNOW_KEY` | `.env` | Klartextstring |
| `NADR_GA_ID` | `.env` | Klartextstring (`G-XXXXXXXXXX`) |
| `NADR_ADSENSE_PUB` | `.env` | Klartextstring (`ca-pub-XXXXXXXXXXXXXXXX`) |
| Google Service Account JSON | `secrets/` (lokal) | JSON-Datei; Pfad in `GOOGLE_INDEXING_KEY_FILE` eintragen |
| SSH-Key für den Server | `~/.ssh/id_ed25519` | Private Key als Datei; öffentlicher Teil muss auf dem Server in `~/.ssh/authorized_keys` eingetragen sein |
| SSH-User & Server-IP | Abschnitt 2.1 dieser Spec | Bereits dokumentiert; bei neuem Projekt anpassen |

**Empfohlener Onboarding-Ablauf für neue Entwickler:**

```
[ ] 1. Repository klonen
[ ] 2. .env-Datei vom bisherigen Entwickler erhalten und im Projekt-Root ablegen
[ ] 3. Google Service Account JSON erhalten und unter secrets/ ablegen
[ ] 4. GOOGLE_INDEXING_KEY_FILE in .env auf den lokalen Pfad setzen
[ ] 5. SSH-Key generieren (falls kein eigener vorhanden): ssh-keygen -t ed25519
[ ] 6. Öffentlichen SSH-Key an Server-Administrator übermitteln
       (oder selbst via ssh-copy-id hinterlegen, sofern temporäres Passwort-Login vorhanden)
[ ] 7. SSH-Verbindung testen: ssh nadr "echo OK"
[ ] 8. Lokalen Build testen: python3 scripts/build_site.py
```

---

*Ende von SPEC-06*
