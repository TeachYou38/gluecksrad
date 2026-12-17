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
3. Tab **Regeln** → ersetzen durch (E-Mail anpassen) → Veröffentlichen:
   ```json
   {
     "rules": {
       "gluecksrad": {
         ".read": true,
         ".write": "auth != null && auth.token.email === 'DEINE@MAIL.de'"
       }
     }
   }
   ```
4. **Build → Authentication → Loslegen → E-Mail/Passwort** aktivieren → Tab **Users → Nutzer hinzufügen** (diese E-Mail + Passwort).
5. **Projekteinstellungen (Zahnrad) → Meine Apps → Web (</>)** → App registrieren → den `firebaseConfig`-Block kopieren.
6. In GitHub `firebase-config.js` bearbeiten (Stift-Symbol): `window.FIREBASE_CONFIG = null;` ersetzen durch
   `window.FIREBASE_CONFIG = { ...kopierter Inhalt... };` → Commit.
7. Laptop: Rad öffnen → Einstellungen → Tab **Live-Sync** → anmelden → „Diese Einstellungen jetzt online speichern“.

Danach: jede Änderung am Laptop erscheint sofort auf dem iPad (läuft gerade ein Dreh, erst danach). Das iPad muss nicht angemeldet sein. Grüner Punkt unten rechts = verbunden.
Fällt das WLAN aus, dreht das Rad mit dem letzten Stand weiter.

## Hinweise
- Gewinnchancen sind nur im PIN-geschützten Bereich sichtbar.
- Felder = nur Optik; das Ergebnis wird nach den eingestellten Chancen gezogen, dann stoppt das Rad auf einem passenden Feld.
- Preis ausverkauft: Tab **Preise** → „aktiv“ abhaken → „ersetzen durch“ wählen.
- Vor dem Basar: Tab Gewinnchancen → „10.000 Drehs simulieren“ zur Kontrolle.
