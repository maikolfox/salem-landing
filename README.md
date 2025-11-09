# Site Web SALEM

Ce projet est le site web officiel de SALEM, une plateforme de technologies financières qui aide les entrepreneurs informels en Afrique à accéder aux services financiers.

## Structure du projet

Le projet est structuré en deux parties principales :

1. **Version React (application complète)**
   - Code source complet dans `/client` et `/server`
   - Utilise React, TypeScript, et Tailwind CSS
   - Formulaire de contact fonctionnel avec API locale

2. **Version HTML autonome** 
   - Fichiers HTML prêts à déployer : `standalone-salem.html` et `salem-release.html`
   - Contient tout le contenu, le CSS et le JavaScript nécessaires
   - Formulaire de contact fonctionnel avec connexion directe à API Gateway

## Versions déployables

### Option 1 : Application React complète

Vous pouvez construire et déployer l'application React complète :

```bash
npm install
npm run build
```

Le résultat se trouvera dans le dossier `dist/`.

### Option 2 : HTML autonome (Recommandé)

Utilisez le fichier `salem-release.html` qui est prêt à être déployé directement sur n'importe quel hébergement web.

## Déploiement

Pour plus de détails sur le déploiement, consultez le fichier [DEPLOYMENT.md](./DEPLOYMENT.md).

Un script de déploiement pour AWS S3 est également inclus :

```bash
./deploy-s3.sh nom-du-bucket [region]
```

## Formulaire de contact

Le formulaire de contact envoie les données à l'API Gateway d'AWS qui se charge de l'envoi d'emails. L'URL d'API est configurée dans les fichiers.

## Personnalisation

La personnalisation principale peut être effectuée en modifiant :

- La couleur principale (#B783A9) dans les fichiers CSS
- Les textes et images dans les fichiers HTML/TSX

## Contact

Pour toute question, contactez :
- Email : contact@business-salem.com
- Téléphone : +225 01 02 44 99 33