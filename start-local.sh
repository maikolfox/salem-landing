#!/bin/bash

# Script pour démarrer l'application SALEM en local

echo "🚀 Démarrage de l'application SALEM+ en mode développement local..."

# Vérifier que node et npm sont installés
if ! command -v node &> /dev/null || ! command -v npm &> /dev/null; then
    echo "❌ Node.js et npm sont nécessaires pour ce script"
    echo "Installez Node.js depuis https://nodejs.org/fr/download/"
    exit 1
fi

# Vérifier la version de Node.js (nous recommandons v16+)
NODE_VERSION=$(node -v | cut -d. -f1 | tr -d 'v')
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "⚠️ Attention: Votre version de Node.js est $NODE_VERSION. Nous recommandons Node.js v16 ou plus."
    echo "L'application pourrait ne pas fonctionner correctement."
    read -p "Voulez-vous continuer quand même ? (o/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Oo]$ ]]; then
        exit 1
    fi
fi

# Installer les dépendances si node_modules n'existe pas
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances (cela peut prendre quelques minutes)..."
    npm install
fi

# Créer un fichier .env s'il n'existe pas déjà
if [ ! -f ".env" ]; then
    echo "📝 Création du fichier .env avec les configurations par défaut..."
    cat > .env << EOF
DATABASE_URL=dummy://connection
API_GATEWAY_URL=https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email
# Port du serveur (8080 par défaut pour le développement local)
PORT=8080
EOF
    echo "✅ Fichier .env créé avec succès"
else
    # Si le fichier .env existe mais ne contient pas PORT, l'ajouter
    if ! grep -q "PORT=" .env; then
        echo "PORT=8080" >> .env
        echo "✅ Configuration du port 8080 ajoutée au fichier .env"
    fi
fi

# Remplacer temporairement les fichiers de configuration Vite par les versions locales
if [ -f "vite.config.local.ts" ]; then
    echo "🔄 Utilisation de la configuration Vite pour environnement local..."
    cp vite.config.ts vite.config.ts.bak
    cp vite.config.local.ts vite.config.ts
fi

if [ -f "server/vite.local.ts" ]; then
    echo "🔄 Utilisation de la configuration server/vite.ts pour environnement local..."
    cp server/vite.ts server/vite.ts.bak
    cp server/vite.local.ts server/vite.ts
fi

# Nettoyer à la sortie
cleanup() {
    echo "🧹 Nettoyage des fichiers temporaires..."
    if [ -f "vite.config.ts.bak" ]; then
        mv vite.config.ts.bak vite.config.ts
    fi
    if [ -f "server/vite.ts.bak" ]; then
        mv server/vite.ts.bak server/vite.ts
    fi
    exit 0
}

# Capturer Ctrl+C
trap cleanup SIGINT

# Démarrer l'application en mode développement
# Récupérer le port configuré
PORT_VALUE=$(grep "PORT=" .env | cut -d '=' -f2)
if [ -z "$PORT_VALUE" ]; then
    PORT_VALUE=8080
fi

echo "🌐 Démarrage du serveur de développement..."
echo "⏳ Veuillez patienter, l'application sera disponible sur http://localhost:$PORT_VALUE"
npm run dev

# Restaurer le fichier de configuration d'origine
cleanup