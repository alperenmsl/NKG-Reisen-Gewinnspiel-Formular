# 🎁 NKG-Reisen Gewinnspiel-Formular

Eine elegante, benutzerfreundliche Frontend-Anwendung für Gewinnspiel-Teilnahmen von **NKG Reisen**. Das Formular ist direkt mit dem **NKG-Reisen-Mitarbeiter-Portal** verknüpft und speichert Daten in Echtzeit in Firebase Firestore.

---

## 🌟 Hauptfeatures

* ⚡ **Dynamischer Gewinnspiel-Status (`useActiveGiveaway`):**
  * Liest das aktuell aktive Gewinnspiel automatisch aus Firebase Firestore aus.
  * Sperrt das Formular automatisch außerhalb des gültigen Zeitraums.
* 🛡️ **Sicherheit & Spam-Schutz:**
  * **Honeypot-Integration:** Unsichtbare Felder zur Beseitigung von Bot-Submissions.
  * In-Memory / Clientseitige Validierung gegen Mehrfacheingaben.
* 📝 **Vollständige Validierung & Consent-Tracking:**
  * Pflichtfeld-Prüfung für Name, E-Mail, Reiseziel und AGB/Datenschutz-Zustimmung.
  * E-Mail-Format-Validation & optionale Telefonnummern-Eingabe.
* ⏱️ **Echtzeit-Synchronisierung:**
  * Übergibt `giveawayId` und `serverTimestamp` an Firestore, um sofort im Mitarbeiter-Portal zu erscheinen.

---

## 🛠️ Tech Stack

* **Frontend:** React + TypeScript
* **Build Tool:** Vite
* **Styling:** CSS3 / Modern Dark Theme UI
* **Backend & DB:** Firebase Firestore & Firebase App Hosting / Hosting Config (`firebase.json`, `firestore.rules`)
* **Linter / Formatter:** ESLint, Oxlint (`.oxlintrc.json`)

---

## 🔗 Zusammenspiel mit dem Mitarbeiter-Portal

```
[ Kunde / User ] 
       │
       ▼ (Formular ausfüllen)
[ NKG Gewinnspiel-Formular ]
       │
       ▼ (Speichert mit giveawayId & serverTimestamp)
[ Firebase Firestore ]
       │
       ▼ (Echtzeit-Synchronisation)
[ NKG Mitarbeiter-Portal Dashboard ]
```

---

## 🚀 Quick Start (Lokale Entwicklung)

### Voraussetzungen

* [Node.js](https://nodejs.org/) (Version LTS empfohlen)
* `npm` oder `yarn`

### Installation

1. **Repository klonen:**
   ```bash
   git clone https://github.com/alperenmsl/NKG-Reisen-Gewinnspiel-Formular.git
   cd NKG-Reisen-Gewinnspiel-Formular
   ```

2. **Abhängigkeiten installieren:**
   ```bash
   npm install
   ```

3. **Firebase Konfiguration:**
   Stelle sicher, dass deine Firebase-Anmeldedaten in `src/firebase.ts` hinterlegt sind oder erstelle eine `.env`-Datei:
   ```env
   VITE_FIREBASE_API_KEY=dein_api_key
   VITE_FIREBASE_AUTH_DOMAIN=deine_auth_domain
   VITE_FIREBASE_PROJECT_ID=deine_project_id
   ```

4. **Entwicklungsserver starten:**
   ```bash
   npm run dev
   ```
   Öffne `http://localhost:3000` (oder den angezeigten Vite-Port) im Browser.

---

## 📜 Verfügbare Skripte

| Befehl | Beschreibung |
| :--- | :--- |
| `npm run dev` | Startet den Vite Entwicklungs-Server |
| `npm run build` | Erstellt den optimierten Produktions-Build im `dist`-Ordner |
| `npm run preview` | Lokale Vorschau des Produktions-Builds |
| `npm run lint` | Prüft Code-Qualität mit ESLint |

---

## 📁 Projektstruktur

```
.
├── public/                 # Statische Assets (Logo, Icons)
├── src/
│   ├── assets/             # Bilder (hero.png, Logos)
│   ├── components/         # Formular-Komponenten (GiveawayForm.tsx, GiveawayForm.css)
│   ├── hooks/              # Custom Hooks (useActiveGiveaway.ts)
│   ├── firebase.ts         # Firebase SDK Initialisierung
│   ├── App.tsx             # Haupt-Anwendungskompontente
│   └── main.tsx            # React Entry Point
├── firebase.json           # Firebase Hosting Configuration
├── firestore.rules         # Security Rules für Firestore
└── package.json
```

---

## 👥 Entwickler & Support

Entwickelt für **NKG Reisen**.

* **Lead Developer:** [@alperenmsl](https://github.com/alperenmsl)