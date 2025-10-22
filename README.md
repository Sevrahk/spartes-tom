## Introduction

Ce projet fournit un environement Docker pour le projet

## Pré-requis

Vous devez avoir installé Docker sur votre machine

## Configuration Firebase

Créer un compte [firebase](https://console.firebase.google.com/)
*Créer un projet Firebase* avec le nom souhaité

Dans le projet, ajouter les produits suivants

- Authentication (choisir : Adresse e-mail/Mot de passe)
- Firestore Database
- Hosting

Pour Firestore Database il faut créer une collection `bookmarks`
Les documents créés doivent contenir 2 champs

- station_id (string)
- user_id (string)

## Environement

Créer un fichier `.env` à partir du fichier `.env.dist` et indiquez les valeur nécessaires à partir de votre compte firebase (Paramètres du projet=>
Paramètres généraux)

## Démarrer le projet

Dans le terminal depuis le dossier du projet lancer la commande
```bash
docker-compose up
```

Une fois la machine lancée, accédez à la machine via la commande
```bash
docker exec -it app_container bash
```

Puis démarrez l'application avec la commande
```bash
npm run dev
```

## Accéder à l'application

Une fois lancée, l'application est disponible à l'adresse [http://localhost:3000](http://localhost:3000)
