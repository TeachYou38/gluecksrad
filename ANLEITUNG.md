# SMV-Glücksrad – Einrichtung

Dateien: `index.html` (komplette App inkl. Logo), `firebase-config.js` (Live-Sync, optional).

## 1. Online stellen (GitHub Pages, ca. 5 Min.)
1. github.com → **New repository** → Name z. B. `gluecksrad` → **Public** → Create.
2. **Add file → Upload files** → `index.html` und `firebase-config.js` hineinziehen → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
4. Nach 1–2 Min. erreichbar unter `https://DEINNAME.github.io/gluecksrad/`.

Ab hier läuft das Rad bereits – Einstellungen dann nur lokal pro Gerät.

## 2. iPad
- Safari → Adresse öffnen → Teilen → **Zum Home-Bildschirm** → startet im Vollbild ohne Adressleiste.
- **Stummschalter aus**, Lautstärke hoch, Auto-Sperre ggf. auf „Nie“.
- Einstellungen: **Logo 1,5 s gedrückt halten** → PIN (Standard 4115).
- Am Laptop: gleiche Adresse mit `?admin` am Ende öffnet direkt die PIN-Abfrage.

## 3. Live-Sync Laptop → iPad (Firebase, kostenlos, ca. 10 Min.)
1. console.firebase.google.com → **Projekt hinzufügen** (z. B. `smv-gluecksrad`, Analytics aus).
2. **Build → Realtime Database → Datenbank erstellen** → Standort *europe-west1* → „Im gesperrten Modus starten“.
3. Tab **Regeln** → Inhalt komplett ersetzen durch den Inhalt von `firebase-rules.json` (identisch mit dem Block hier), `DEINE@MAIL.de` an allen 5 Stellen anpassen → Veröffentlichen:
   ```json
   {
     "rules": {
       "gluecksrad": {
         ".read": true,
         "config": { ".write": "auth != null && auth.token.email === 'DEINE@MAIL.de'" },
         "sounds": { ".write": "auth != null && auth.token.email === 'DEINE@MAIL.de'" },
         "stats": {
           "$day": {
             ".write": "auth != null && auth.token.email === 'DEINE@MAIL.de'",
             "$prize": {
               ".write": true,
               ".validate": "newData.isNumber() && ((auth != null && auth.token.email === 'DEINE@MAIL.de') || newData.val() === (data.exists() ? data.val() : 0) + 1)"
             }
           }
         }
       }
     }
   }
   ```
   Bedeutung: Jeder darf lesen; Einstellungen und Sounds ändert nur dein Konto; das iPad darf ohne Login Gewinne zählen, aber nur jeweils um +1.
4. **Build → Authentication → Loslegen → E-Mail/Passwort** aktivieren → Tab **Users → Nutzer hinzufügen** (diese E-Mail + Passwort).
5. **Projekteinstellungen (Zahnrad) → Meine Apps → Web (</>)** → App registrieren → den `firebaseConfig`-Block kopieren.
6. In GitHub `firebase-config.js` bearbeiten (Stift-Symbol): `window.FIREBASE_CONFIG = null;` ersetzen durch
   `window.FIREBASE_CONFIG = { ...kopierter Inhalt... };` → Commit.
7. Laptop: Rad öffnen → Einstellungen → Tab **Live-Sync** → anmelden → „Diese Einstellungen jetzt online speichern“.

Danach: jede Änderung am Laptop erscheint sofort auf dem iPad (läuft gerade ein Dreh, erst danach). Das iPad muss nicht angemeldet sein. Grüner Punkt unten rechts = verbunden.
Fällt das WLAN aus, dreht das Rad mit dem letzten Stand weiter.

## Testmodus / Statistik
- Einstellungen → Tab **Modus & Statistik**: „Testmodus“ (nichts wird gezählt, Hinweis oben auf dem Rad) oder „Live – wird gezählt“.
- Statistik pro Tag: Anzahl je Preis, Drehs gesamt, Einnahmen (Preis pro Dreh einstellbar), CSV-Export.
- Mit Live-Sync: Zählung aller Geräte online; ohne: nur auf dem jeweiligen Gerät.

## Sounds
- Standard: Applaus (Trostpreis), Jubel + Applaus (Hauptpreis) aus dem Ordner `sounds/`.
- Eigene Datei: Tab **Allgemein → Gewinn-Sounds** (max. 1,5 MB, z. B. freie Sounds von pixabay.com/sound-effects).

## Hinweise
- Gewinnchancen sind nur im PIN-geschützten Bereich sichtbar.
- Felder = nur Optik; das Ergebnis wird nach den eingestellten Chancen gezogen, dann stoppt das Rad auf einem passenden Feld.
- Preis ausverkauft: Tab **Preise** → „aktiv“ abhaken → „ersetzen durch“ wählen.
- Vor dem Basar: Tab Gewinnchancen → „10.000 Drehs simulieren“ zur Kontrolle.
