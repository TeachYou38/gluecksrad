// Live-Sync zwischen Laptop und iPad (optional).
// Ohne Eintrag hier läuft das Glücksrad im lokalen Modus: Einstellungen gelten nur auf dem jeweiligen Gerät.
//
// So aktivieren (Anleitung siehe ANLEITUNG.md, Schritt 3):
// 1. In der Firebase-Konsole unter Projekteinstellungen > Allgemein > "Meine Apps" > Web-App den Konfigurationsblock kopieren.
// 2. Die Zeile "window.FIREBASE_CONFIG = null;" unten durch den Block ersetzen, z. B.:
//
// window.FIREBASE_CONFIG = {
//   apiKey: "AIza...",
//   authDomain: "smv-gluecksrad.firebaseapp.com",
//   databaseURL: "https://smv-gluecksrad-default-rtdb.europe-west1.firebasedatabase.app",
//   projectId: "smv-gluecksrad",
//   appId: "1:123:web:abc"
// };

window.FIREBASE_CONFIG = null;
