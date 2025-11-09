#!/bin/bash

# Script pour construire la version React et la préparer pour S3
echo "🚀 Construction de l'application React pour le déploiement sur S3..."

# Vérifier que node et npm sont installés
if ! command -v node &> /dev/null || ! command -v npm &> /dev/null; then
    echo "❌ Node.js et npm sont nécessaires pour ce script"
    exit 1
fi

# Créer un dossier de build si nécessaire
mkdir -p build

# Créer un fichier env.js pour stocker l'URL de l'API Gateway
echo "📝 Création du fichier d'environnement..."
cat > client/public/env.js << EOF
window.env = {
  API_GATEWAY_URL: "https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email"
};
EOF

# Construction de l'application React avec Vite
echo "📦 Construction de l'application avec Vite..."
npm run build

# Vérifier si la construction a réussi
if [ $? -ne 0 ]; then
    echo "❌ Échec de la construction"
    exit 1
fi

# Copier les fichiers dans le dossier de build
echo "📋 Préparation des fichiers pour S3..."
cp -r dist/* build/

echo "✅ Construction terminée ! Les fichiers sont prêts dans le dossier 'build'"
echo ""
echo "Pour déployer sur Amazon S3, utilisez la commande AWS CLI :"
echo "aws s3 sync build/ s3://votre-bucket-s3 --delete"
echo ""
echo "N'oubliez pas de configurer les permissions CORS sur votre bucket S3 et de configurer CloudFront si nécessaire."