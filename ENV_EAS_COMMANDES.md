# Rapport : variables d'environnement EAS (Méthode 1 – CLI)

## Modifications effectuées

- **eas.json** : les profils `development`, `preview` et `production` ont été reliés aux environments EAS via la clé `"environment"`.

---

## 1. Créer les variables sur EAS (à exécuter vous-même)

Utilisez l’URL **dev** Convex que vous utilisez en local (ex. celle de votre `.env.local`).  
Remplacez `VOTRE_URL_CONVEX_DEV` par votre URL réelle, par exemple :  
`https://qualified-goose-260.eu-west-1.convex.cloud`

### Environment `development`

```bash
eas env:create --name EXPO_PUBLIC_CONVEX_URL --value "VOTRE_URL_CONVEX_DEV" --environment development --visibility sensitive
```

### Environment `preview`

```bash
eas env:create --name EXPO_PUBLIC_CONVEX_URL --value "VOTRE_URL_CONVEX_DEV" --environment preview --visibility sensitive
```

### Environment `production`

```bash
eas env:create --name EXPO_PUBLIC_CONVEX_URL --value "VOTRE_URL_CONVEX_DEV" --environment production --visibility sensitive
```

**Remarque :** Si vous utilisez aussi `EXPO_PUBLIC_CONVEX_SITE_URL` dans le code, ajoutez-la de la même façon pour chaque environment, en remplaçant par l’URL site correspondante (ex. `https://qualified-goose-260.eu-west-1.convex.site`).

---

## 2. Commande de build APK (preview)

Une fois les variables créées pour l’environment `preview` :

```bash
eas build --profile preview --platform android
```

Pour un build AAB (production) :

```bash
eas build --profile production --platform android
```

---

## Récapitulatif

| Étape | Action |
|-------|--------|
| 1 | Remplacer `VOTRE_URL_CONVEX_DEV` dans les 3 commandes `eas env:create` par votre URL Convex dev (ex. `https://qualified-goose-260.eu-west-1.convex.cloud`) |
| 2 | Exécuter les 3 commandes `eas env:create` (une par environment) |
| 3 | Lancer `eas build --profile preview --platform android` pour générer l’APK avec les bonnes clés |

Les variables en visibilité **sensitive** restent utilisables par Metro pour inclure les `EXPO_PUBLIC_*` dans le bundle de l’APK.
