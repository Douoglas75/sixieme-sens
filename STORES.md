# Publier Sixième Sens sur Google Play et l'App Store

L'app web est déjà prête à être emballée avec Capacitor (capacitor.config.json, appels /api vers l'adresse publique, rappel quotidien en notification locale).

## Avant tout (obligatoire pour les deux boutiques)
- Remplir PUBLISHER et CONTACT dans src/legal/Legal.tsx
- Ajouter SUPABASE_SERVICE_ROLE_KEY dans les variables Vercel (suppression de compte)
- Faire relire les pages légales (avocat ou CNIL)

## Android (Google Play)
1. Compte développeur Google Play. Compte personnel récent : test fermé de 12 testeurs pendant 14 jours avant la production.
2. Sur ton ordinateur : npm install, npm i -D @capacitor/cli @capacitor/android, npm run build, npx cap add android, npx cap sync, puis ouvrir dans Android Studio.
3. Générer un bundle signé (.aab), remplir la fiche : politique de confidentialité (/privacy), sécurité des données, lien de suppression de compte (/delete-account), captures d'écran.

## iPhone (App Store)
1. Compte Apple Developer, un Mac avec Xcode.
2. npm i -D @capacitor/ios, npx cap add ios, npx cap sync, ouvrir dans Xcode.
3. Règle 4.2 : l'app doit offrir plus qu'un site (notifications locales, partage natif, hors ligne). Les décrire dans les notes de revue.
4. Étiquettes de confidentialité exactes, suppression de compte dans l'app (déjà faite), politique de confidentialité en ligne.
