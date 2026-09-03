# 📇 Carnet d'Adresses Numérique (Full-Stack CRUD)

Une application web moderne et fluide de gestion de carnet d'adresses construite avec une architecture découplée : un puissant backend **Laravel 11 (REST API)** et un frontend dynamique en **React 19**, **TypeScript** et **Bootstrap 5**.

Cette application permet d'ajouter des contacts, de les lister dans un tableau interactif filtrable, et d'afficher leurs informations détaillées sous la forme d'une carte de visite virtuelle animée.

---

## ✨ Fonctionnalités

- ➕ **Gestion CRUD complète** : Ajout, consultation, modification et suppression de clients.
- 🖼️ **Gestion d'Avatars** : Téléversement d'images de profil physiques (avec fallback sur image par défaut et nettoyage automatique au niveau du stockage serveur lors d'une suppression ou modification).
- 🔍 **Recherche et Filtrage dynamique** : Filtrage instantané côté client grâce à `react-data-table-component`.
- 📇 **Composants d'Aperçu** : Modales interactives affichant les détails des contacts sous la forme de cartes de visite stylisées.
- 🔔 **Notifications temps réel** : Gestion des messages d'erreur et de succès via `react-toastify`.

---

## 🛠️ Stack Technique

### Backend (API REST)
- **Framework** : Laravel 11
- **Base de données** : MySQL
- **Outils clés** : Eloquent ORM, API Resource Controllers, Local Storage Disk.

### Frontend
- **Framework & Superset** : React 19 & TypeScript
- **Build Tool** : Vite
- **Styles & UI** : Bootstrap 5 + Bootstrap Icons + Tailwind CSS (Backend build pipeline)
- **Gestion Réseau** : Axios (Requêtes HTTP via `FormData`)

---

## 📁 Structure du Projet

```text
laravel-react/
├── laravel-rest-api/                 # 💻 Dossier Backend Laravel
│   ├── app/Http/Controllers/        # Contient CustomerController.php
│   ├── app/Models/                  # Contient Customer.php (avec l'Accesseur d'images)
│   ├── routes/api.php               # Point d'accès de l'API Resource
│   └── storage/app/public/avatars/  # Zone de stockage physique des photos
│
└── react-js-crud-laravel/            # 🎨 Dossier Frontend React
    ├── src/components/              # App.jsx, MyForm.jsx, CustomerList.jsx, Loader.jsx
    ├── src/api/axios.ts             # Configuration centrale du client Axios
    ├── src/types/Customer.ts        # Interfaces strictes TypeScript
    └── index.html                   # Fichier d'entrée nettoyé sous Bootstrap
```

---

## 🚀 Installation et Démarrage Local

Assurez-vous d'avoir installé au préalable [WampServer](https://wampserver.com), **Composer** et **Node.js**.

### 1. Configuration et Lancement du Backend (Laravel)

Ouvrez un terminal dans le dossier du backend (`C:\wamp64\www\laravel-react\laravel-rest-api`) :

```bash
# 1. Installer les dépendances PHP
composer install

# 2. Copier et configurer le fichier d'environnement
cp .env.example .env

# 3. Générer la clé d'application
php artisan key:generate

# 4. Créer le lien symbolique pour l'accès aux photos de profil (Crucial pour React)
php artisan storage:link
```

Configurez votre fichier `.env` avec le nom de votre base de données MySQL :
```env
APP_URL=http://127.0.0.1:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_react
DB_USERNAME=root
DB_PASSWORD=
```

Exécutez ensuite les migrations de base de données et lancez le serveur :
```bash
# Exécuter les migrations
php artisan migrate

# Démarrer l'API Laravel
php artisan serve
```
*Le serveur backend tourne désormais sur : `http://127.0.0.1:8000`*

---

### 2. Configuration et Lancement du Frontend (React)

Ouvrez un second terminal dans le dossier frontend (`C:\wamp64\www\laravel-react\react-js-crud-laravel`) :

```bash
# 1. Installer les modules Node
npm install

# 2. Démarrer le serveur de développement Vite
npm run dev
```
*L'application est accessible dans votre navigateur à l'adresse : `http://localhost:5173/`*

---

## 🔗 Endpoints API Exposés

Le contrôleur utilise l'architecture standard `Route::apiResource('customers', CustomerController::class)` :

| Méthode HTTP | URI | Action | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/customers` | `index` | Récupère la liste triée des contacts |
| **POST** | `/api/customers` | `store` | Crée un contact avec upload d'avatar |
| **GET** | `/api/customers/{id}` | `show` | Affiche les détails d'un contact |
| **POST** | `/api/customers/{id}` | `update` | Modifie un contact (via spoofing `_method=PUT`) |
| **DELETE** | `/api/customers/{id}` | `destroy` | Supprime le contact et son fichier image |

---

## 📝 Licence
Ce projet est sous licence [MIT](LICENSE).
