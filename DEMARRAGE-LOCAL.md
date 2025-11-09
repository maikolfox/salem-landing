# Guide de démarrage local du projet SALEM+

Ce guide vous explique comment installer et exécuter le projet SALEM+ sur votre machine locale.

## Prérequis

1. Node.js v16+ (de préférence v18 ou plus récent)
2. npm (inclus avec Node.js)
3. Git (pour cloner le dépôt)

## Méthode simplifiée (recommandée)

### Sous Linux/Mac

```bash
./start-local.sh
```

### Sous Windows

```
start-local-windows.bat
```

Ces scripts automatisent tout le processus d'installation et de démarrage.

## Méthode manuelle (si la méthode simplifiée ne fonctionne pas)

### 1. Cloner le dépôt

```bash
git clone <URL-DU-REPO-SALEM> salem-project
cd salem-project
```

### 2. Installer les dépendances

```bash
npm install
```

Cette commande installe toutes les dépendances définies dans le fichier `package.json`.

### 3. Configuration des variables d'environnement

Créez un fichier `.env` à la racine du projet avec le contenu suivant :

```
DATABASE_URL=dummy://connection
API_GATEWAY_URL=https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email
```

Note : Pour le démarrage local, vous n'avez pas besoin d'une vraie base de données car l'application fonctionne principalement comme une vitrine statique avec un formulaire de contact.

### 4. Configuration de Vite pour environnement local

Si vous rencontrez une erreur avec `import.meta.dirname` :

```bash
# Sous Linux/Mac
cp vite.config.local.ts vite.config.ts

# Sous Windows
copy vite.config.local.ts vite.config.ts
```

N'oubliez pas de restaurer le fichier original lorsque vous avez terminé :

```bash
# Sous Linux/Mac
cp vite.config.ts.bak vite.config.ts

# Sous Windows
copy vite.config.ts.bak vite.config.ts
```

### 5. Démarrer le serveur de développement

```bash
npm run dev
```

Cette commande démarre :
- Le serveur Express pour gérer les requêtes API (y compris l'API de formulaire de contact)
- Le serveur de développement Vite pour le frontend React

### 6. Accéder à l'application

Ouvrez votre navigateur et accédez à:

```
http://localhost:5000
```

L'application devrait maintenant être accessible et fonctionnelle.

## Résolution des problèmes courants

### Erreur avec import.meta.dirname

Si vous obtenez une erreur comme `TypeError [ERR_INVALID_ARG_TYPE]: The "paths[0]" argument must be of type string. Received undefined`, c'est probablement lié à `import.meta.dirname` qui est spécifique à Replit.

Cette erreur peut apparaître dans plusieurs fichiers :
- `vite.config.ts` 
- `server/vite.ts`

Solution : Utilisez le script de démarrage automatique (recommandé) ou remplacez manuellement les fichiers problématiques par leurs versions adaptées pour l'environnement local :

```bash
# Sous Linux/Mac
cp vite.config.local.ts vite.config.ts
cp server/vite.local.ts server/vite.ts

# Sous Windows
copy vite.config.local.ts vite.config.ts
copy server\vite.local.ts server\vite.ts
```

### Erreur de port déjà utilisé

Si vous voyez une erreur comme `EADDRINUSE: address already in use 0.0.0.0:5000`, cela signifie que le port 5000 est déjà utilisé par une autre application.

Solution :
1. Trouvez et arrêtez l'application qui utilise le port 5000
2. Ou modifiez le port utilisé par le serveur dans `server/index.ts` (puis redémarrez)

### Erreur lors de l'envoi de formulaire

Si le formulaire de contact ne fonctionne pas, vérifiez :
1. Que l'URL de l'API Gateway est correcte dans votre fichier `.env`
2. Que votre connexion internet est active
3. Les logs dans la console du navigateur pour d'éventuelles erreurs CORS

## Commandes utiles

- `npm run build` : Construit la version de production
- `npm run db:push` : Met à jour le schéma de base de données (pas nécessaire pour le fonctionnement de base)
- `./build-for-s3.sh` : Construit l'application pour le déploiement sur S3


