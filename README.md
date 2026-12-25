
# Kasa — Plateforme de location immobilière

Projet réalisé dans le cadre de la formation Développeur d'application React chez OpenClassrooms.

## Présentation

Kasa est une plateforme de location d'appartements et de maisons entre particuliers.

L'objectif du projet est de moderniser une ancienne application ASP.NET en développant une nouvelle interface avec Next.js et React, connectée à une API REST Express.js fournie par OpenClassrooms.

Le développement s'appuie sur les maquettes Figma et le Product Backlog, avec une attention particulière portée à la performance, à l'accessibilité, au référencement naturel et à la maintenabilité du code.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| Next.js | Framework React et App Router |
| React | Composants et gestion des états |
| TypeScript | Typage statique |
| Tailwind CSS | Styles et responsive design |
| Express.js | API REST |
| SQLite | Base de données |
| JWT | Authentification |
| Vitest | Tests unitaires |
| React Testing Library | Tests des composants React |
| JSDoc | Documentation du code |
| ESLint | Qualité du code |
| Vercel | Hébergement du frontend |
| Railway | Hébergement du backend |

## Fonctionnalités

- Consultation des logements depuis l'API.
- Affichage dynamique des fiches de logements.
- Carrousel interactif avec navigation au clavier.
- Composants Collapse pour les contenus repliables.
- Gestion et persistance des favoris.
- Inscription, connexion et déconnexion.
- Gestion des sessions et des rôles utilisateurs.
- Création de logements.
- Upload de photos.
- Interface de messagerie.
- Référencement naturel et métadonnées dynamiques.
- Sitemap et données structurées Schema.org.

## Installation

### Prérequis

- Node.js compatible avec les dépendances du projet.
- npm.
- Git.

### Cloner le dépôt

```bash
git clone https://github.com/OusskouBadr/Kasa.git
cd Kasa
```

### Lancer le backend

Depuis la racine du projet :

```bash
cd backend
npm install
```

Sous PowerShell, configurer le port et le secret JWT :

```powershell
$env:PORT="8000"
$env:JWT_SECRET="votre-secret-local"
npm start
```

L'API est accessible à l'adresse :

http://localhost:8000

La base SQLite est initialisée automatiquement au démarrage. Les données initiales sont importées depuis le fichier `backend/data/properties.json` lorsque la base est vide.

### Lancer le frontend

Dans un second terminal, depuis la racine du projet :

```bash
cd frontend
npm install
```

Créer un fichier `.env.local` dans le dossier `frontend` et renseigner les variables d'environnement nécessaires à la communication avec l'API.

Puis lancer le serveur de développement :

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:3000

Les fichiers contenant des secrets ne doivent pas être versionnés.

## Architecture du projet

```text
Kasa/
├── backend/
│   ├── bin/
│   ├── controllers/
│   ├── data/
│   ├── middlewares/
│   ├── public/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── db.js
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── tests/
│   └── types/
└── README.md
```

L'architecture sépare les composants d'interface, les pages, les appels API et la logique métier afin de faciliter la maintenance du projet.

Les Server Components sont privilégiés lorsque les interactions côté client ne sont pas nécessaires.

## Authentification et permissions

L'authentification repose sur des tokens JWT générés par le backend et conservés dans un cookie HttpOnly côté frontend.

L'application distingue trois rôles :

- Client : consultation des logements, favoris et accès à la messagerie.
- Owner : création de logements et gestion de ses propres propriétés selon les permissions de l'API.
- Admin : permissions administratives définies par le backend.

Les utilisateurs non authentifiés sont redirigés vers la page de connexion lorsqu'ils souhaitent accéder à une fonctionnalité protégée.

Un client souhaitant publier un logement peut devenir propriétaire. Ce changement de rôle ne lui donne aucun droit de modification sur les logements des autres propriétaires.

## Adaptations du backend

Le backend initial a été fourni par OpenClassrooms.

Des adaptations ciblées ont été réalisées pour répondre aux besoins du frontend :

- Vérification de la session utilisateur avec `/auth/me`.
- Transition du rôle client vers propriétaire avec `/auth/become-owner`.
- Gestion des permissions liées à la création des logements.
- Adaptation de la gestion des images uploadées.
- Mise à disposition des fichiers uploadés via Express.
- Configuration du stockage persistant en production.

Les endpoints d'origine non nécessaires au périmètre fonctionnel du projet ont été conservés.

## Tests unitaires

Les tests sont réalisés avec Vitest et React Testing Library.

Depuis le dossier `frontend` :

```bash
npm test
```

Les tests couvrent notamment :

| Suite de tests | Tests réussis |
| --- | ---: |
| Authentification | 6 |
| Carrousel | 7 |
| Favoris | 7 |
| Total | 20 |

### Vérification de la qualité du code

```bash
npm run lint
```

### Compilation de production

```bash
npm run build
```

## Performance, accessibilité et SEO

Plusieurs optimisations ont été mises en place :

- Optimisation des images avec `next/image`.
- Chargement différé des images lorsque pertinent.
- Rendu côté serveur avec Next.js.
- Métadonnées dynamiques avec `generateMetadata`.
- URLs descriptives utilisant des slugs.
- Sitemap dynamique.
- Fichier robots.txt.
- Données structurées Schema.org.
- Attributs alternatifs des images.
- Navigation au clavier.
- Utilisation de balises HTML sémantiques.

### Résultats Lighthouse

Les derniers audits desktop réalisés sur les pages testées ont obtenu les résultats suivants :

| Catégorie | Score |
| --- | ---: |
| Performance | 100/100 |
| Accessibilité | 100/100 |
| Bonnes pratiques | 100/100 |
| SEO | 100/100 |

Ces résultats correspondent aux conditions des audits réalisés et peuvent varier selon l'environnement de test.

## Documentation

Les fonctions et composants principaux sont documentés avec JSDoc afin de faciliter la compréhension du code et sa reprise par un autre développeur.

## Déploiement

Le frontend est hébergé sur Vercel et le backend sur Railway.

Les deux services sont connectés au dépôt GitHub pour permettre les déploiements automatiques.

Un volume persistant Railway est monté sur `/app/data` afin de conserver la base SQLite et les images uploadées lors des redéploiements.

La persistance des images a été vérifiée après un redéploiement du backend.

### Liens

- Dépôt GitHub : https://github.com/OusskouBadr/Kasa
- Frontend : https://kasa-beta-olive.vercel.app/
- Backend : https://kasa-production-5ce0c7c3.up.railway.app

## Limites et évolutions possibles

Le sprint 1 constitue le périmètre obligatoire du projet. Plusieurs fonctionnalités du sprint 2 optionnel ont également été développées.

La messagerie est actuellement une démonstration d'interface. Les messages sont conservés temporairement dans l'état React et ne sont pas transmis ni enregistrés dans la base de données.

Les évolutions possibles comprennent :

- Persistance des conversations.
- Transmission réelle des messages.
- Confirmation d'inscription par email.
- Gestion avancée des annonces.

## Auteur

Badr Ousskou

Projet OpenClassrooms — Développeur d'application React — 2026.
