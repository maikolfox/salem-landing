#!/bin/bash

# Script pour déployer l'application React sur S3
# Note: Vous devez configurer vos credentials AWS avant d'utiliser ce script

# Vérifiez que le nom du bucket est fourni en argument
if [ -z "$1" ]; then
    echo "❌ Erreur : Vous devez spécifier un nom de bucket S3"
    echo "Usage: ./deploy-to-s3.sh nom-de-votre-bucket-s3"
    exit 1
fi

BUCKET_NAME=$1

# Vérifier que aws cli est installé
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI est nécessaire pour ce script"
    echo "Installez-le avec: pip install awscli"
    echo "Puis configurez-le avec: aws configure"
    exit 1
fi

# Vérifier que le dossier build existe
if [ ! -d "build" ]; then
    echo "❌ Le dossier 'build' n'existe pas. Exécutez d'abord ./build-for-s3.sh"
    exit 1
fi

# Déployer sur S3
echo "🚀 Déploiement sur S3 bucket: $BUCKET_NAME"
aws s3 sync build/ s3://$BUCKET_NAME --delete

# Vérifier si le déploiement a réussi
if [ $? -ne 0 ]; then
    echo "❌ Échec du déploiement"
    exit 1
fi

echo "✅ Déploiement terminé avec succès!"
echo ""
echo "Votre site devrait être accessible à l'adresse:"
echo "http://$BUCKET_NAME.s3-website.votre-region.amazonaws.com"
echo ""
echo "N'oubliez pas de configurer votre bucket S3 pour l'hébergement de site web statique dans la console AWS:"
echo "1. Allez dans les propriétés du bucket"
echo "2. Activez 'Static website hosting'"
echo "3. Définissez 'index.html' comme document d'index"
echo "4. Définissez également 'index.html' comme document d'erreur (pour les SPA)"
echo ""
echo "Pour un nom de domaine personnalisé, configurez CloudFront et Route53."