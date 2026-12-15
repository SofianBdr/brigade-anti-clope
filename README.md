# Taffe

*Anciennement « Brigade anti-clope » (le dépôt garde ce nom).*

Appli mobile (iOS + Android) pour suivre sa consommation de cigarettes, facile à partager avec ses proches.
Construite avec [Expo](https://expo.dev) (React Native + TypeScript) et Expo Router.

## Tester sur ton téléphone

1. Installe **Expo Go** sur ton téléphone (App Store ou Play Store).
2. Sur ton ordinateur :
   ```bash
   npm install
   npm start
   ```
3. Scanne le QR code affiché (appareil photo sur iPhone, appli Expo Go sur Android).
   Chaque modification du code se recharge en direct sur le téléphone.

Si ton téléphone n'est pas sur le même Wi-Fi que l'ordinateur : `npx expo start --tunnel`.

## Commandes utiles

```bash
npm start           # serveur de développement + QR code
npm run lint        # vérification du style
npm run typecheck   # vérification des types
npm run doctor      # diagnostic de la config Expo
```

## Structure

```
src/
  app/        écrans (Expo Router : un fichier = un écran), sans logique métier
  features/   une fonctionnalité = un dossier autonome, ajoutable ou retirable
  shared/     code partagé entre fonctionnalités
  theme/      couleurs de l'appli
assets/images icônes et écran de démarrage
app.json      configuration de l'appli (nom, icônes, identifiants iOS/Android)
```

## Règles de développement

Voir [AGENTS.md](AGENTS.md) : architecture modulaire, et on avance petit à petit, une fonctionnalité demandée à la fois.

## Feuille de route

On avance petit à petit : chaque étape est découpée en petits incréments, validés un par un dans Expo Go avant d'être envoyés sur GitHub.

### Fait ✅
- Base du projet Expo (iOS + Android, TypeScript, Expo Router, thème clair)
- Consignes : architecture modulaire (`src/features/<nom>/`), aucune fonctionnalité sans demande
- Nom de l'appli : « Taffe »
- Compteur du jour (`daily-log`) : horloge 24 h avec une pastille par cigarette, pastilles regroupées sous 10 min d'écart, carte de détail sous l'horloge, boutons « +1 » et « +1 avec commentaire », données gardées sur le téléphone, jeu de démo en développement

### À venir
1. **Historique** : voir les jours précédents (par exemple les 7 derniers jours)
2. **Corriger une erreur** : supprimer ou modifier une cigarette ajoutée par erreur
3. **Widget d'écran d'accueil** iOS + Android, pour ajouter une cigarette sans ouvrir l'appli (nécessite un « development build » au lieu d'Expo Go)
4. **Partager avec ses proches** : installer l'appli sur leur téléphone (build EAS), puis éventuellement partager ses progrès

### Idées pour plus tard (rien n'est décidé)
Statistiques, argent économisé, objectifs.
