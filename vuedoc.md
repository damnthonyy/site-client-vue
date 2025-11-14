# Application Vue.js avec intégration Osmow

Application Vue.js 3 configurée pour intégrer le blog et les articles Osmow via des scripts d'embed dynamiques.

## 📋 Table des matières

- [Présentation](#présentation)
- [Architecture du projet](#architecture-du-projet)
- [Installation](#installation)
- [Configuration](#configuration)
- [Structure détaillée des fichiers](#structure-détaillée-des-fichiers)
- [Fonctionnement de l'intégration Osmow](#fonctionnement-de-lintégration-osmow)
- [Routes et navigation](#routes-et-navigation)
- [Commandes disponibles](#commandes-disponibles)
- [Dépannage](#dépannage)

---

## 🎯 Présentation

Cette application Vue.js permet d'intégrer facilement le contenu Osmow (blog et articles) dans votre site web. Elle utilise Vue Router pour gérer la navigation et charge dynamiquement les scripts d'embed Osmow selon la route visitée.

### Technologies utilisées

- **Vue.js 3.5** - Framework JavaScript réactif
- **Vue Router 4.6** - Gestion du routing
- **TypeScript 5.9** - Typage statique
- **Vite 7.2** - Build tool et serveur de développement
- **Osmow** - Plateforme de gestion de contenu

---

## 📁 Architecture du projet

```
client-site-vue/
│
├── 📄 index.html                 # Point d'entrée HTML
├── 📄 package.json               # Dépendances et scripts npm
├── 📄 vite.config.js             # Configuration Vite
├── 📄 tsconfig.json              # Configuration TypeScript
├── 📄 tsconfig.node.json         # Configuration TypeScript pour Node
├── 📄 README.md                  # Documentation (ce fichier)
│
├── 📂 src/                       # Code source de l'application
│   │
│   ├── 📄 main.js                # Point d'entrée JavaScript
│   ├── 📄 App.vue                # Composant racine de l'application
│   ├── 📄 vite-env.d.ts          # Déclarations de types pour Vite
│   │
│   ├── 📂 router/                # Configuration du routing
│   │   └── 📄 index.ts           # Définition des routes Vue Router
│   │
│   ├── 📂 osmow/                 # Composants d'intégration Osmow
│   │   ├── 📄 BlogEmbed.vue      # Composant pour la page blog
│   │   ├── 📄 ArticleEmbed.vue   # Composant pour les articles
│   │   └── 📄 loadScript.ts      # Utilitaires pour charger les scripts
│   │
│   └── 📂 assets/                # Ressources statiques
│       └── 📄 base.css           # Styles CSS de base
│
├── 📂 dist/                      # Build de production (généré)
├── 📂 node_modules/              # Dépendances npm (généré)
└── 📄 .env                       # Variables d'environnement (à créer)
```

---

## 🚀 Installation

### Prérequis

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Étapes d'installation

1. **Cloner ou télécharger le projet**

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Créer le fichier `.env`**
   ```bash
   cp .env.example .env  # Si vous avez un fichier exemple
   # Sinon, créez manuellement un fichier .env
   ```

4. **Configurer les variables d'environnement** (voir section [Configuration](#configuration))

5. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

L'application sera accessible sur `http://localhost:4173` (port configuré dans `vite.config.js`).

---

## ⚙️ Configuration

### Variables d'environnement

Créez un fichier `.env` à la racine du projet avec les variables suivantes :

```env
# ID du site Osmow (obligatoire)
VITE_OSMOW_SITE_ID=019a8211-6055-7732-a155-8c4c3dc00dda

# URL de votre site (obligatoire)
VITE_OSMOW_SITE_URL=http://localhost:4173

# Signature de sécurité Osmow (obligatoire)
VITE_OSMOW_SIGNATURE=23b01cac9f39b36b571faaf353fe42ba158ee2f0d94286f4018cf40f9a5b904a

# URL de base des scripts Osmow (optionnel, valeur par défaut)
VITE_OSMOW_SCRIPT_BASE=https://app.osmow.com
```

> **Note** : Les variables doivent commencer par `VITE_` pour être accessibles dans le code client via `import.meta.env`.

### Configuration Vite

Le fichier `vite.config.js` configure :

- **Plugin Vue** : Traitement des fichiers `.vue`
- **Port du serveur** : 4173
- **Ouverture automatique** : Le navigateur s'ouvre automatiquement au démarrage

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 4173,
    open: true,
  },
});
```

### Configuration TypeScript

- **tsconfig.json** : Configuration pour le code source (`src/`)
- **tsconfig.node.json** : Configuration pour les fichiers de build (Vite)

Les deux fichiers sont nécessaires pour que TypeScript fonctionne correctement avec Vite.

---

## 📄 Structure détaillée des fichiers

### `index.html`

Point d'entrée HTML de l'application. Contient un `<div id="app">` où Vue monte l'application.

```html
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Client Site Vue</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

### `src/main.js`

Point d'entrée JavaScript de l'application. Crée l'instance Vue, configure le router et monte l'application.

```javascript
import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router';
import './assets/base.css';

createApp(App).use(router).mount('#app');
```

**Fonctions** :
- Importe le composant racine `App.vue`
- Importe et configure Vue Router
- Importe les styles de base
- Monte l'application sur l'élément `#app`

### `src/App.vue`

Composant racine de l'application. Contient uniquement `<router-view />` qui affiche le composant correspondant à la route active.

```vue
<template>
  <router-view />
</template>
```

**Rôle** : Point de rendu pour tous les composants de route.

### `src/router/index.ts`

Configuration complète du routing avec Vue Router.

**Routes définies** :

1. **`/`** → Redirige vers `/blog`
2. **`/blog`** → Affiche `BlogEmbed` (page blog)
   - Alias : `/blog/` (gère les URLs avec slash final)
3. **`/blog/:slug(.+)`** → Affiche `ArticleEmbed` (article spécifique)
   - Le slug doit contenir au moins un caractère (regex `.+`)

**Props passées aux composants** :
- `siteId` : ID du site Osmow
- `siteUrl` : URL du site
- `signature` : Signature de sécurité

**Fonctionnalités** :
- Utilise `createWebHistory()` pour un routing HTML5 (URLs propres)
- Passe les variables d'environnement comme props aux composants
- Gère les alias pour éviter les problèmes de slash final

### `src/osmow/BlogEmbed.vue`

Composant pour afficher la page blog Osmow.

**Fonctionnement** :
1. Reçoit les props : `siteId`, `siteUrl`, `signature`, `embedGridOnly`
2. Dans `onMounted`, charge le script `blog-embed.js` avec les attributs data requis
3. Le script Osmow injecte le contenu dans `<div id="my-blog" />`
4. Dans `onBeforeUnmount`, supprime le script pour éviter les fuites mémoire

**Attributs data passés au script** :
- `data-sign` : Signature de sécurité
- `data-site-id` : ID du site
- `data-url` : URL du site
- `data-embed` : `"true"` pour grille seule, `"false"` pour page complète

### `src/osmow/ArticleEmbed.vue`

Composant pour afficher un article Osmow spécifique.

**Fonctionnement** :
1. Extrait le slug depuis `route.params.slug`
2. Reçoit les props : `siteId`, `siteUrl`, `signature`
3. Dans `onMounted`, charge le script `article-embed.js` avec le slug
4. Le script Osmow injecte l'article dans `<div id="my-article" />`
5. Dans `onBeforeUnmount`, supprime le script

**Attributs data passés au script** :
- `data-sign` : Signature de sécurité
- `data-site-id` : ID du site
- `data-url` : URL du site
- `data-article-slug` : Slug de l'article (extrait de l'URL)

**Gestion du slug** :
- Supporte les slugs simples : `/blog/mon-article`
- Supporte les slugs avec slashes : `/blog/categorie/mon-article`
- Vérifie que le slug existe avant de charger le script

### `src/osmow/loadScript.ts`

Utilitaires pour charger et supprimer les scripts Osmow dynamiquement.

**Fonction `loadScript`** :
- Vérifie si le script existe déjà (évite les doublons)
- Crée un élément `<script>` avec les attributs requis
- Utilise `setAttribute` pour créer les attributs `data-*` (support des tirets)
- Ajoute le script au `<body>`
- Logs de débogage pour vérifier la création des attributs

**Fonction `removeScript`** :
- Supprime le script du DOM lors du démontage du composant
- Évite les fuites mémoire et les conflits

**Pourquoi `setAttribute` au lieu de `dataset` ?**
- `dataset` ne supporte que le camelCase (`dataSiteId`)
- Osmow nécessite des attributs avec tirets (`data-site-id`)
- `setAttribute` permet de créer n'importe quel attribut

### `src/vite-env.d.ts`

Déclarations TypeScript pour les variables d'environnement Vite.

**Rôle** :
- Définit le type `ImportMetaEnv` avec les variables Osmow
- Permet l'autocomplétion et la vérification de types
- Évite les erreurs TypeScript sur `import.meta.env`

### `src/assets/base.css`

Styles CSS de base pour l'application.

**Contenu** :
- Reset des marges du body
- Configuration de la police système
- Centrage de l'application dans la viewport

---

## 🔧 Fonctionnement de l'intégration Osmow

### Principe général

L'intégration Osmow fonctionne en chargeant dynamiquement des scripts JavaScript externes qui injectent le contenu dans des conteneurs spécifiques.

### Flux d'exécution

#### Pour la page blog (`/blog`) :

1. L'utilisateur navigue vers `/blog`
2. Vue Router charge le composant `BlogEmbed`
3. `BlogEmbed.onMounted()` s'exécute
4. `loadScript()` crée un `<script>` avec :
   ```html
   <script 
     id="osmow-blog-script"
     src="https://app.osmow.com/blog-embed.js"
     data-sign="..."
     data-site-id="..."
     data-url="..."
     data-embed="false"
     async
     defer
   ></script>
   ```
5. Le script Osmow s'exécute et injecte le contenu dans `<div id="my-blog" />`
6. Lors de la navigation, `onBeforeUnmount()` supprime le script

#### Pour un article (`/blog/mon-article`) :

1. L'utilisateur navigue vers `/blog/mon-article`
2. Vue Router extrait `slug = "mon-article"`
3. Vue Router charge le composant `ArticleEmbed`
4. `ArticleEmbed` extrait le slug depuis `route.params.slug`
5. `loadScript()` crée un `<script>` avec :
   ```html
   <script 
     id="osmow-article-mon-article"
     src="https://app.osmow.com/article-embed.js"
     data-sign="..."
     data-site-id="..."
     data-url="..."
     data-article-slug="mon-article"
     async
     defer
   ></script>
   ```
6. Le script Osmow charge l'article correspondant au slug
7. Le contenu est injecté dans `<div id="my-article" />`

### Gestion des erreurs

- **Slug manquant** : Le composant `ArticleEmbed` vérifie que le slug existe avant de charger le script
- **Script déjà chargé** : `loadScript` vérifie l'existence du script avant de le créer
- **Nettoyage** : Les scripts sont supprimés lors du démontage pour éviter les fuites mémoire

---

## 🧭 Routes et navigation

### Routes disponibles

| Route | Composant | Description |
|-------|-----------|-------------|
| `/` | → | Redirige vers `/blog` |
| `/blog` | `BlogEmbed` | Page blog complète ou grille |
| `/blog/` | `BlogEmbed` | Alias de `/blog` |
| `/blog/:slug` | `ArticleEmbed` | Article spécifique |

### Exemples d'URLs

- `http://localhost:4173/` → Redirige vers `/blog`
- `http://localhost:4173/blog` → Page blog
- `http://localhost:4173/blog/` → Page blog (alias)
- `http://localhost:4173/blog/mon-premier-article` → Article
- `http://localhost:4173/blog/categorie/article` → Article avec chemin

### Navigation programmatique

```javascript
import { useRouter } from 'vue-router';

const router = useRouter();

// Naviguer vers le blog
router.push('/blog');

// Naviguer vers un article
router.push('/blog/mon-article');

// Naviguer avec le nom de la route
router.push({ name: 'blog-article', params: { slug: 'mon-article' } });
```

---

## 📦 Commandes disponibles

### Développement

```bash
npm run dev
```

Lance le serveur de développement Vite avec :
- Hot Module Replacement (HMR)
- Rechargement automatique
- Ouverture automatique du navigateur
- Port : 4173

### Build de production

```bash
npm run build
```

Génère les fichiers optimisés dans le dossier `dist/` :
- Minification du code
- Optimisation des assets
- Tree-shaking (suppression du code inutilisé)

### Prévisualisation du build

```bash
npm run preview
```

Lance un serveur local pour tester le build de production avant le déploiement.

---

## 🐛 Dépannage

### Erreur : "data-article-slug est requis"

**Cause** : Le slug n'est pas correctement extrait de l'URL.

**Solutions** :
1. Vérifiez que l'URL contient bien un slug : `/blog/mon-article`
2. Vérifiez la console pour voir les logs de débogage
3. Assurez-vous que la route est bien configurée dans `router/index.ts`

### Erreur : "Maximum call stack size exceeded"

**Cause** : Boucle de redirection infinie dans le router.

**Solutions** :
1. Vérifiez qu'il n'y a pas de routes en conflit
2. Assurez-vous que les alias sont correctement configurés
3. Videz le cache du navigateur (Ctrl+Shift+R)

### Le contenu Osmow ne s'affiche pas

**Vérifications** :
1. Les variables d'environnement sont-elles correctement définies dans `.env` ?
2. Le script est-il bien chargé ? (vérifiez dans l'onglet Network des DevTools)
3. Les attributs `data-*` sont-ils présents sur le script ? (vérifiez dans l'onglet Elements)
4. Y a-t-il des erreurs dans la console du navigateur ?

### Le script se charge plusieurs fois

**Cause** : Le script n'est pas supprimé lors de la navigation.

**Solution** : Vérifiez que `onBeforeUnmount()` appelle bien `removeScript()`.

### Erreurs TypeScript

**Solutions** :
1. Vérifiez que `tsconfig.json` et `tsconfig.node.json` sont présents
2. Vérifiez que `src/vite-env.d.ts` contient les déclarations de types
3. Redémarrez le serveur TypeScript dans votre IDE

---

## 📚 Ressources supplémentaires

- [Documentation Vue.js 3](https://vuejs.org/)
- [Documentation Vue Router](https://router.vuejs.org/)
- [Documentation Vite](https://vitejs.dev/)
- [Documentation TypeScript](https://www.typescriptlang.org/)
- [Documentation Osmow](https://app.osmow.com)

---

## 📝 Notes importantes

- Les variables d'environnement doivent commencer par `VITE_` pour être accessibles côté client
- Le fichier `.env` ne doit **jamais** être commité dans Git (ajoutez-le au `.gitignore`)
- Les scripts Osmow sont chargés de manière asynchrone (`async defer`)
- Chaque composant gère son propre cycle de vie de script (chargement/déchargement)

---

## 👤 Auteur

Application créée pour l'intégration Osmow avec Vue.js 3.

---

## 📄 Licence

MIT
