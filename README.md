# Stefan kocht 👨‍🍳

Expo React Native App — Mitgliederbereich mit Zutaten-Rezept-Finder.

## Screens
- **Welcome** — Onboarding mit Foto
- **Register** — Name, Email, Passwort
- **Abo** — Monatlich €19 / Jährlich €159
- **Home** — Zutaten wählen (6 Kategorien)
- **Results** — Rezepte nach Match-Score
- **Rezept** — Detail mit Zutaten & Schritten

## Demo Login
- Email: mitglied@stefan.at
- Passwort: kochen2025

## Setup

### Voraussetzungen
1. Node.js installieren: https://nodejs.org
2. Expo Go App auf Handy installieren (App Store / Play Store)

### Starten
```bash
npm install
npx expo start
```
QR-Code mit Expo Go App scannen → App läuft auf deinem Handy!

## Stripe einbinden
In `constants.ts` die `stripePrice` Werte durch echte Stripe Price IDs ersetzen.
In `app/abo.tsx` die `weiter` Funktion mit Stripe Checkout verbinden.

## Neue Rezepte hinzufügen
In `constants.ts` im `REZEPTE` Array einfach ein neues Objekt hinzufügen.

## Farben
- Brand: #6F7F62
- Brand Dark: #4A5E40
- Sand (Background): #F7F6F0
