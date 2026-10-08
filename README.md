# 🎟️ NKG-Reisen Gewinnspiel-Formular

[![TypeScript](https://img.shields.io/badge/TypeScript-59.2%25-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![CSS3](https://img.shields.io/badge/CSS-35.3%25-1572B6?style=for-the-badge&logo=css3)](https://developer.mozilla.org/de/docs/Web/CSS)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite)](https://vitejs.js.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=for-the-badge&logo=firebase)](https://firebase.google.com/)

Eine moderne, performante Frontend-Anwendung zur öffentlichen Erfassung von Gewinnspiel-Teilnahmen. Das Formular ist direkt an das **NKG-Reisen Mitarbeiter-Portal** und die **Firebase Firestore Database** gekoppelt.

---

## 🌟 Hauptfeatures

- 🎟️ **Dynamische Gewinnspiel-Anbindung:** Über den Custom-Hook `useActiveGiveaway` wird das aktuell aktive Gewinnspiel live aus Firestore ausgelesen (`giveawayId`).
- 🔒 **Zeitfenster-Sperre:** Liegt der Aufruf außerhalb des aktiven Teilnahmezeitraums, wird das Formular automatisch für Eingaben gesperrt.
- 🛡️ **Spam- & Bot-Schutz:**
  - **Honeypot-Feld:** Unsichtbares Formularfeld fängt automatisierte Spambots ab.
  - **Rate Limiting & Timestamping:** Speicherung von `uploadedAt` via Firebase `serverTimestamp()`.
- 📋 **Vollständige Datenerfassung:**
  - Pflichtfelder: Vorname, Nachname, E-Mail, Zielort, AGB/Datenschutz-Zustimmung
  - Optionale Felder: Telefonnummer
- 🎨 **Responsive UI / Glassmorphism Design:** Modernes Dark-Theme mit stylischem Transparenz-Look und Hintergrundbild.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React + TypeScript
- **Build Tool:** Vite (mit Fast Refresh / HMR)
- **Styling:** CSS3 (Custom Glassmorphism styling)
- **Backend / Database:** Firebase Firestore Database
- **Code Quality:** ESLint, Oxlint

---

## 🚀 Quick Start (Lokale Entwicklung)

### Voraussetzungen

Stelle sicher, dass du folgende Tools installiert hast:

- [Node.js](https://nodejs.org/) (Version LTS empfohlen)
- `npm` oder `yarn` / `pnpm`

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

3. **Umgebungsvariablen konfigurieren:**
   Erstelle eine `.env.local` Datei im Root-Verzeichnis:

   ```bash
   cp .env.example .env.local
   ```

   Trage deine Firebase-Konfigurationsschlüssel ein:

   ```env
   VITE_FIREBASE_API_KEY=dein_api_key
   VITE_FIREBASE_AUTH_DOMAIN=deine_auth_domain
   VITE_FIREBASE_PROJECT_ID=deine_project_id
   VITE_FIREBASE_STORAGE_BUCKET=dein_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=deine_sender_id
   VITE_FIREBASE_APP_ID=deine_app_id
   ```

4. **Entwicklungsserver starten:**

   ```bash
   npm run dev
   ```

   Das Formular läuft nun lokal unter `http://localhost:3000` (oder `http://localhost:5173`).

---

## 📜 Verfügbare Skripte

In der `package.json` stehen folgende Befehle zur Verfügung:

| Befehl            | Beschreibung                                                  |
| :---------------- | :------------------------------------------------------------ |
| `npm run dev`     | Startet den Vite Dev-Server mit Hot Module Replacement (HMR)  |
| `npm run build`   | Erstellt das produktionsbereite Build im `dist`-Ordner        |
| `npm run preview` | Vorschau des Produktions-Builds lokal testen                  |
| `npm run lint`    | Führt ESLint aus, um Code-Qualität und Syntaxfehler zu prüfen |

---

## 📁 Projektstruktur

```text
.
├── public/                  # Statische Assets (Logo, Favicon, Hero Images)
├── src/
│   ├── assets/              # Lokale Medien (hero.png, react.svg, vite.svg)
│   ├── components/          # Formular-Komponenten & CSS
│   │   ├── GiveawayForm.tsx
│   │   └── GiveawayForm.css
│   ├── hooks/               # Custom React Hooks
│   │   └── useActiveGiveaway.ts
│   ├── pages/               # App-Seiten & Layouts
│   ├── firebase.ts          # Firebase Client Init & Firestore Config
│   ├── App.tsx              # Haupt-App Komponente
│   └── main.tsx             # App Entry Point
├── .firebase/               # Firebase Hosting Build Configuration
├── firebase.json            # Firebase Hosting Setup
├── firestore.rules          # Firestore Security Rules
├── firestore.indexes.json   # Firestore DB Indizes
└── package.json
```

---

## 🔗 Zusammenspiel mit dem Mitarbeiter-Portal

```text
┌─────────────────────────┐               ┌─────────────────────────────┐
│  Mitarbeiter-Portal     │               │  Gewinnspiel-Formular       │
│  (Admin-Oberfläche)     │               │  (Öffentliche Landing Page) │
└───────────┬─────────────┘               └──────────────┬──────────────┘
            │                                            │
            │ Erstellt / Steuert Gewinnspiel             │ Liest aktives Gewinnspiel
            ▼                                            ▼
┌───────────────────────────────────────────────────────────────────────┐
│                     Firebase Firestore Database                       │
└───────────────────────────────────────────────────────────────────────┘
```

1. Im **Mitarbeiter-Portal** wird ein neues Gewinnspiel erstellt und aktiviert.
2. Das **Gewinnspiel-Formular** ermittelt live über `useActiveGiveaway` die aktive `giveawayId` und den Gültigkeitszeitraum.
3. Eingereichte Teilnahmen fließen direkt in die Firestore-Collection und werden im Dashboard des Portals live gefiltert und ausgewertet.

---

## 👥 Entwickler & Support

Entwickelt für **NKG Reisen**.

- **Lead Developer:** [@alperenmsl](https://github.com/alperenmsl)
