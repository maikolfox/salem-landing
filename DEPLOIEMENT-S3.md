# Guide de déploiement sur Amazon S3

Ce guide explique comment déployer le site Salem+ sur Amazon S3 pour l'hébergement web statique.

## Prérequis

1. Un compte AWS
2. AWS CLI installé et configuré avec vos identifiants
3. Un bucket S3 créé pour l'hébergement web

## Étapes de déploiement

### 1. Construction du site

Pour construire la version production de l'application React :

```bash
./build-for-s3.sh
```

Ce script va :
- Exécuter `npm run build` pour créer une version optimisée
- Copier les fichiers dans un dossier `build`

### 2. Déploiement sur S3

Une fois la construction terminée, déployez sur S3 :

```bash
./deploy-to-s3.sh nom-de-votre-bucket-s3
```

Remplacez `nom-de-votre-bucket-s3` par le nom de votre bucket S3.

### 3. Configuration du bucket S3 pour l'hébergement web

Dans la console AWS :

1. Ouvrez votre bucket S3
2. Allez dans l'onglet "Propriétés"
3. Activez "Static website hosting"
4. Définissez "index.html" comme document d'index
5. Définissez également "index.html" comme document d'erreur (pour que les routes React fonctionnent)
6. Notez l'URL d'accès au site

### 4. Configuration CORS (si nécessaire)

Si votre site utilise l'API Gateway, configurez CORS sur votre bucket S3 :

```bash
aws s3api put-bucket-cors --bucket nom-de-votre-bucket-s3 --cors-configuration file://s3-cors-config.json
```

### 5. Configuration des permissions du bucket

Assurez-vous que votre bucket est accessible publiquement (pour un site web) :

1. Allez dans l'onglet "Permissions" de votre bucket
2. Désactivez "Block all public access" 
3. Ajoutez une politique de bucket qui autorise l'accès public en lecture :

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::nom-de-votre-bucket-s3/*"
    }
  ]
}
```

### 6. Configuration de CloudFront (optionnel mais recommandé)

Pour de meilleures performances et HTTPS :

1. Créez une distribution CloudFront avec votre bucket S3 comme origine
2. Configurez le certificat SSL si vous utilisez un domaine personnalisé
3. Configurez le comportement de cache avec "Redirect HTTP to HTTPS"
4. Définissez "index.html" comme document par défaut

## Dépannage

- Si vous voyez une page blanche après déploiement, vérifiez que tous les fichiers ont été correctement téléchargés vers S3
- Si les routes ne fonctionnent pas, assurez-vous que le document d'erreur est configuré sur "index.html"
- Pour les problèmes CORS, vérifiez que le fichier `s3-cors-config.json` est correctement configuré



aws s3 sync ./dist/public s3://www.business-salem.com/ --delete --profile business-salem