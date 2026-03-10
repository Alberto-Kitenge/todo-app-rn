# Todo App RN

Application mobile de gestion de tâches (Todo) développée avec React Native, Expo et Convex comme backend temps réel. Supporte les thèmes clair/sombre avec persistance locale.

## Fonctionnalités

- **CRUD complet** : Ajouter, modifier, supprimer et cocher des tâches
- **Backend temps réel** : Synchronisation instantanée via Convex
- **Thème clair/sombre** : Basculement avec persistance via AsyncStorage
- **Barre de progression** : Suivi visuel des tâches complétées
- **Statistiques** : Vue détaillée (total, complétées, actives) dans les paramètres
- **Zone de danger** : Suppression de toutes les tâches en un clic
- **UI moderne** : Dégradés (LinearGradient), icônes Ionicons, animations

## Stack technique

- **Framework** : React Native 0.81 + Expo SDK 54
- **Langage** : TypeScript (strict)
- **Routing** : Expo Router (file-based, tabs)
- **Backend** : Convex (base de données temps réel, queries & mutations)
- **Thème** : Context API + AsyncStorage
- **UI** : expo-linear-gradient, @expo/vector-icons (Ionicons)

## Prérequis

- Node.js 18+
- npm
- Un compte [Convex](https://www.convex.dev/) avec un projet configuré

## Installation

```bash
# Cloner le repository
git clone <url-du-repo>

# Installer les dépendances
npm install

# Configurer Convex — créer un fichier .env.local avec :
# EXPO_PUBLIC_CONVEX_URL=<votre-url-convex>

# Lancer le backend Convex
npx convex dev

# Dans un autre terminal, lancer l'app
npm start
```

## Scripts disponibles

- `npm start` — Démarre le serveur de développement Expo
- `npm run android` — Lance sur Android
- `npm run ios` — Lance sur iOS
- `npm run web` — Lance sur le web
- `npm run lint` — Vérifie le code avec ESLint

## Structure du projet

```
todo-app-rn/
├── app/                    # Écrans (Expo Router, file-based routing)
│   ├── _layout.tsx         # Layout racine (ConvexProvider + ThemeProvider)
│   └── (tabs)/
│       ├── _layout.tsx     # Layout des onglets (Todos / Settings)
│       ├── index.tsx       # Écran principal — liste des tâches
│       └── settings.tsx    # Écran paramètres (stats, préférences, danger zone)
├── components/             # Composants réutilisables
│   ├── Header.tsx          # En-tête avec progression
│   ├── TodoInput.tsx       # Champ d'ajout de tâche
│   ├── EmptyState.tsx      # État vide de la liste
│   ├── LoadingSpinner.tsx  # Indicateur de chargement
│   ├── ProgressStats.tsx   # Statistiques (total, complétées, actives)
│   ├── Preferences.tsx     # Préférences (thème clair/sombre)
│   └── DangerZone.tsx      # Suppression de toutes les tâches
├── convex/                 # Backend Convex
│   ├── schema.ts           # Schéma de la base de données (table todos)
│   └── todos.ts            # Queries & mutations (CRUD + clearAll)
├── hooks/
│   └── useTheme.tsx        # Hook + Provider pour le thème
├── assets/                 # Images et styles
└── package.json
```

## Contact

**Alberto Kitenge**

- Email : kitengewalberto@gmail.com
- LinkedIn : [alberto-kitenge](https://www.linkedin.com/in/alberto-kitenge-6446a0274)
- GitHub : [@Alberto-Kitenge](https://github.com/Alberto-Kitenge)
