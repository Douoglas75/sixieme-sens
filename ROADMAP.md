# Sixième Sens (6S) — Feuille de route

Règle : on avance dans l'ordre. Dire « continue » = lancer la prochaine étape non cochée.
Coût : 🟢 léger · 🟡 moyen · 🔴 lourd (à garder pour la fin)

## Phase 0 — Config & sécurité 🟢
- [x] index.html : manifest, chemin /src/main.tsx, titre unifié, viewport-fit
- [x] manifest.webmanifest, sw.js minimal (hors-ligne, jamais de cache /api)
- [x] vercel.json : CSP + en-têtes fusionnés, rewrites simplifiés, COOP compatible OAuth Google
- [x] vite.config.ts : clé GEMINI_API_KEY retirée du bundle client (faille)
- [x] package.json : `start` corrigé, vite en devDependencies, nom du projet
- [ ] À faire par toi : régénérer la clé Gemini (elle a pu être exposée), l'ajouter dans les variables Vercel
- [ ] À faire par toi : fournir icon-512.png, src/, api/index.ts, server.ts à jour, app.js

## Phase 0.5 — Audit serveur 🟢 (fait)
- [x] Secret de session en variable d'environnement (SESSION_SECRET à créer sur Vercel)
- [x] Identité utilisateur issue de la session, plus du client (faille : lecture/écriture des données de n'importe qui)
- [x] Fin du compte partagé « default_user » pour les jetons Google/Spotify
- [x] État OAuth anti-CSRF + postMessage limité à notre domaine
- [x] Scope Gmail retiré (inutile, sensible)
- [x] Faux pas Google Fit et fausses alertes IA supprimés
- [x] Vite chargé uniquement en développement
- [ ] Reste : sessions en mémoire et /tmp = non persistants sur Vercel → Supabase (phase 2)
- [ ] Reste : jetons OAuth à chiffrer en base, limitation de débit, validation des entrées

## Phase 1 — Interface (front) 🟡 (livrée, à tester)
- [x] src/ reconstruit (main, App, store, ui, 6 écrans)
- [x] 6 domaines avec Finance, hexagone des six sens, score global sur 6
- [x] Plus de fausses données : check-in quotidien, états vides, démo clairement signalée
- [x] Mise en page mobile (largeur max), « System Architecture » retiré, radar social recentré
- [x] Nom unique « Sixième Sens », affirmations de sécurité fausses retirées
- [ ] À tester : `npm install && npm run lint && npm run build`, puis déploiement Vercel
- [ ] Mettre icon-192.png et icon-512.png dans le dossier public/
- [ ] Reste : analyse de liens (Gemini), anti-scroll natif, Ghost-Admin (domaine administratif)

## Phase 2 — Données & backend 🟡
- [x] Supabase : projet « sixieme-sens » (Paris, gratuit) créé, tables profils/checkins/contacts/focus + RLS, 0 alerte de sécurité
- [ ] Brancher l'app : connexion par e-mail, synchronisation des check-ins et des proches, import des données locales
- [ ] Auth : Google + compte local
- [ ] API Express : /api/health, /api/user, /api/data
- [ ] Sécurité : un seul système de PIN (React), chiffrement local réel, retirer l'affichage « AES-256 ACTIF » tant que ce n'est pas vrai

## Phase 3 — Anticipation 🔴
- [ ] Météo (Open-Meteo, gratuit, sans clé)
- [ ] Google Maps / trafic : trajets du jour, alerte de départ
- [ ] Google Fit + Agenda : fatigue, surcharge, rappels
- [x] Résumé de ta journée : météo + conseils simples selon l'hexagone (accueil)
- [ ] Gemini côté serveur : prédictions et analyseur de liens
- [ ] Finance : Plaid (budget, échéances)

## Phase 4 — Viralité & lancement 🔴
- [x] Carte « Score de vie » partageable (image) : bouton sur l'accueil, partage natif Android/iPhone
- [ ] Parrainage, notifications push
- [ ] RGPD : export, suppression, charte réelle
- [ ] Tests, déploiement Vercel, phase bêta

## Conformité et boutiques 🟡 (livrée, à finaliser)
- [x] Pages publiques : /privacy, /terms, /legal, /delete-account (brouillons à faire relire)
- [x] Consentement explicite à l'inscription (horodaté), âge minimum 15 ans
- [x] Suppression de compte réelle (serveur) : nécessite SUPABASE_SERVICE_ROLE_KEY sur Vercel
- [x] Serveur déplacé à Paris (cdg1)
- [x] Préparation Capacitor : config, appels API absolus, CORS, rappel quotidien en notification locale
- [x] PUBLISHER (particulier) et CONTACT renseignés dans src/legal/Legal.tsx
- [ ] Emballer et publier : voir STORES.md

## Passe de correction (5 déc. 2026) 🟢
- [x] Dates décalées d'un jour (fuseau horaire) corrigées
- [x] Minuteur de focus : survit au changement d'onglet et à l'écran verrouillé
- [x] Carte Google cachée tant que non configurée
- [x] Mot de passe oublié + nouveau mot de passe
- [x] Check-in proposé dès le premier lancement
- [x] Tendances chargées à la demande (démarrage plus rapide)
- [x] Écran de secours en cas de plantage, aperçu du lien au partage
- [ ] Reste : Google (agenda), trafic/Maps, analyse de liens, publication boutiques
- [x] Série de jours de check-in (🔥), bilan de la semaine, carte de partage corrigée (texte qui se chevauchait en bas)
