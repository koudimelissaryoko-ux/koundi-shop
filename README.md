# KOUNDI Shop - Plateforme E-Commerce Multilingue

**KOUNDI Shop** est une plateforme d'e-commerce éco-responsable multilingue, spécialisée dans la vente de créations artisanales et d'upcycling en Afrique de l'Ouest et à l'international. Le design a été fidèlement reproduit pixel-perfect à partir de Figma.

---

## 🛠️ Stack Technique

- **Framework** : Next.js 15 (App Router, React 19)
- **Stylisation** : Tailwind CSS, Vanilla CSS
- **Animations** : Framer Motion (micro-animations, transitions)
- **Internationalisation (i18n)** : `next-intl` (Français, Anglais, Espagnol, Portugais, Japonais)
- **État (State)** : React Context (`CartContext` persistant avec le `localStorage`)
- **Icônes** : Lucide React
- **Typographie** : Outfit & Playfair Display (Google Fonts)

---

## 📂 Structure du Projet

Le projet respecte une architecture modulaire et scalable :

```
├── locales/               # Fichiers de traduction JSON (FR, EN, ES, PT, JA)
├── public/
│   └── assets/            # Images de démonstration Figma pré-téléchargées
├── src/
│   ├── app/               # Routeur d'application Next.js (par locale)
│   ├── components/        # Composants visuels réutilisables (Header, Footer, etc.)
│   ├── context/           # Contexte global (Panier, Favoris, Recherche, Utilisateur)
│   ├── data/              # Base de données de produits mockés (25 articles)
│   ├── i18n/              # Configuration next-intl de routage et de requêtes
│   ├── styles/            # Fichier CSS global de design system (globals.css)
│   └── types/             # Types TypeScript stricts
├── tailwind.config.ts     # Configuration de la charte graphique et des animations
├── next.config.ts         # Configuration Next.js (unification next-intl)
├── package.json           # Dépendances et scripts
└── tsconfig.json          # Configuration TypeScript
```

---

## 🚀 Installation & Exécution Locale

Pour lancer le projet sur votre machine :

### 1. Cloner ou initialiser le dossier
Si vous venez de récupérer le code, ouvrez votre terminal dans le dossier racine `KOUNDI SHOP` :

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement local
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 📦 Déploiement sur GitHub et Vercel

Pour mettre le site en ligne :

### 1. Publier sur GitHub

Dans votre terminal :

```bash
# Initialiser Git
git init

# Ajouter les fichiers
git add .

# Enregistrer l'état initial
git commit -m "Initial commit - KOUNDI Shop"

# Associer votre dépôt distant
git remote add origin https://github.com/VOTRE_PSEUDO/koundi-shop.git
git branch -M main

# Pousser les fichiers vers la branche principale
git push -u origin main
```

### 2. Déployer sur Vercel
1. Rendez-vous sur [Vercel](https://vercel.com) et connectez-vous avec votre compte GitHub.
2. Cliquez sur **Add New > Project**, puis importez le dépôt `koundi-shop`.
3. Cliquez sur **Deploy**. Vercel détectera automatiquement Next.js et publiera votre site en quelques secondes !
