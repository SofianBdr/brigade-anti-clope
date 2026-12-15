# Brigade anti-clope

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
  app/        écrans (Expo Router : un fichier = un écran)
  theme/      couleurs et thème clair/sombre
assets/images icônes et écran de démarrage
app.json      configuration de l'appli (nom, icônes, identifiants iOS/Android)
```

## Feuille de route

1. Base du projet Expo ✅
2. Le cœur : bouton « +1 », compteur du jour, historique sur 7 jours (données sur le téléphone)
3. Widget d'écran d'accueil iOS + Android (nécessitera un « development build » au lieu d'Expo Go)
4. Plus tard : statistiques, argent économisé, objectifs, partage entre proches
