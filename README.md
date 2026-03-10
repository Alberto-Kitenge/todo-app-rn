# Todo App React Native

> Application mobile de gestion de tâches, temps réel, bilingue (FR/EN), avec thème clair/sombre et déploiement EAS.

[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Convex](https://img.shields.io/badge/Convex-Backend-FF6B35)](https://convex.dev)

---

## Fonctionnalités

| Domaine | Détail |
|--------|--------|
| **Tâches** | CRUD complet : ajout, édition, suppression, marquage terminé |
| **Sync temps réel** | Convex : données à jour sur tous les appareils |
| **Interface** | Dégradés, icônes Ionicons, barre de progression, statistiques |
| **Thème** | Clair / sombre avec persistance (AsyncStorage) |
| **Langues** | Français et anglais (détection appareil, `expo-localization` + `i18n-js`) |
| **Paramètres** | Stats (total, complétées, actives), préférences, zone de réinitialisation |

---

## Stack technique

| Couche | Technologies |
|--------|--------------|
| **Framework** | React 19, React Native 0.81, Expo SDK 54 |
| **Langage** | TypeScript (strict) |
| **Routing** | Expo Router (file-based, onglets Todos / Settings) |
| **Backend** | Convex (queries, mutations, sync temps réel) |
| **i18n** | expo-localization, i18n-js (clés dans `locales/`) |
| **UI** | expo-linear-gradient, @expo/vector-icons (Ionicons), react-native-reanimated |

---

## Prérequis

- **Node.js** 18+
- **npm**
- Compte [Convex](https://www.convex.dev/) avec un déploiement (dev/production)
- (Optionnel) Compte [Expo](https://expo.dev) pour EAS Build

---

## Installation

```bash
# Cloner le dépôt
git clone <url-du-repo>
cd todo-app-rn

# Dépendances
npm install
```

### Variables d'environnement

Créer un fichier **`.env.local`** à la racine (ne pas le commiter) :

```env
CONVEX_DEPLOYMENT=dev:nom-de-votre-deployment
EXPO_PUBLIC_CONVEX_URL=https://nom-de-votre-deployment.region.convex.cloud
EXPO_PUBLIC_CONVEX_SITE_URL=https://nom-de-votre-deployment.region.convex.site
```

### Lancer l'app en local

```bash
# Terminal 1 : backend Convex
npx convex dev

# Terminal 2 : app Expo
npm start
```

Puis ouvrir dans Expo Go ou un émulateur (Android / iOS).

---

## Scripts

| Commande | Description |
|----------|-------------|
| `npm start` | Serveur de développement Expo |
| `npm run android` | Lancer sur Android |
| `npm run ios` | Lancer sur iOS |
| `npm run web` | Lancer en mode web |
| `npm run lint` | Vérification ESLint |

---

## Structure du projet

```
todo-app-rn/
├── app/
│   ├── _layout.tsx          # Racine : ConvexProvider, ThemeProvider, i18n
│   └── (tabs)/
│       ├── _layout.tsx      # Onglets (Todos / Settings)
│       ├── index.tsx        # Liste des tâches
│       └── settings.tsx     # Paramètres
├── components/
│   ├── Header.tsx           # En-tête + progression
│   ├── TodoInput.tsx        # Saisie nouvelle tâche
│   ├── EmptyState.tsx       # État vide
│   ├── LoadingSpinner.tsx   # Chargement
│   ├── ProgressStats.tsx    # Stats (total, complétées, actives)
│   ├── Preferences.tsx     # Préférences (thème, etc.)
│   └── DangerZone.tsx       # Réinitialisation complète
├── convex/
│   ├── schema.ts            # Schéma (table todos)
│   └── todos.ts             # Queries & mutations
├── hooks/
│   └── useTheme.tsx         # Thème clair/sombre
├── lib/
│   └── i18n.ts              # Config i18n (expo-localization + i18n-js)
├── locales/
│   ├── en.json              # Chaînes anglaises
│   └── fr.json              # Chaînes françaises
├── assets/                  # Images, styles
├── app.json                 # Config Expo (plugins, locales, build)
├── eas.json                 # Profils EAS Build (preview, production)
└── ENV_EAS_COMMANDES.md     # Commandes EAS pour variables d'environnement
```

---

## Internationalisation (FR / EN)

L'app utilise la langue de l'appareil (ou la langue par app sur iOS/Android).  
Traductions dans **`locales/en.json`** et **`locales/fr.json`** ; chargement dans **`lib/i18n.ts`**.  
Le plugin **expo-localization** dans `app.json` déclare les locales supportées (`en`, `fr`) pour le sélecteur de langue système.

---

## Build et déploiement (EAS)

Les profils **preview** (APK) et **production** (AAB) sont reliés aux *environments* EAS pour injecter les variables (ex. `EXPO_PUBLIC_CONVEX_URL`) au build.

- **Création des variables** : voir **[ENV_EAS_COMMANDES.md](./ENV_EAS_COMMANDES.md)** (commandes `eas env:create` et commande de build).
- **Build APK (preview)** : `eas build --profile preview --platform android`
- **Build AAB (production)** : `eas build --profile production --platform android`

---

## Contact

**Alberto Kitenge**

- Email : kitengewalberto@gmail.com
- LinkedIn : [alberto-kitenge](https://www.linkedin.com/in/alberto-kitenge-6446a0274)
- GitHub : [@Alberto-Kitenge](https://github.com/Alberto-Kitenge)
