@echo off
setlocal

echo 🚀 Démarrage de l'application SALEM+ en mode développement local...

REM Vérifier que Node.js est installé
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js est nécessaire pour ce script
    echo Installez Node.js depuis https://nodejs.org/fr/download/
    goto :end
)

REM Installer les dépendances si nécessaire
if not exist "node_modules" (
    echo 📦 Installation des dépendances (cela peut prendre quelques minutes)...
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ Erreur lors de l'installation des dépendances
        goto :end
    )
)

REM Créer un fichier .env s'il n'existe pas déjà
if not exist ".env" (
    echo 📝 Création du fichier .env avec les configurations par défaut...
    (
        echo DATABASE_URL=dummy://connection
        echo API_GATEWAY_URL=https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email
        echo PORT=8080
    ) > .env
    echo ✅ Fichier .env créé avec succès
) else (
    REM Vérifier si PORT existe dans le fichier .env
    findstr /C:"PORT=" .env >nul
    if errorlevel 1 (
        echo PORT=8080 >> .env
        echo ✅ Configuration du port 8080 ajoutée au fichier .env
    )
)

REM Remplacer temporairement les fichiers de configuration Vite par les versions locales
if exist "vite.config.local.ts" (
    echo 🔄 Utilisation de la configuration Vite pour environnement local...
    copy vite.config.ts vite.config.ts.bak
    copy vite.config.local.ts vite.config.ts
)

if exist "server\vite.local.ts" (
    echo 🔄 Utilisation de la configuration server\vite.ts pour environnement local...
    copy server\vite.ts server\vite.ts.bak
    copy server\vite.local.ts server\vite.ts
)

REM Récupérer le port configuré
for /F "tokens=2 delims==" %%G in ('findstr "PORT=" .env') do set PORT_VALUE=%%G
if "%PORT_VALUE%"=="" set PORT_VALUE=8080

echo 🌐 Démarrage du serveur de développement...
echo ⏳ Veuillez patienter, l'application sera disponible sur http://localhost:%PORT_VALUE%
call npm run dev

REM Restaurer les fichiers de configuration d'origine
if exist "vite.config.ts.bak" (
    echo 🧹 Nettoyage des fichiers temporaires...
    copy vite.config.ts.bak vite.config.ts
    del vite.config.ts.bak
)

if exist "server\vite.ts.bak" (
    copy server\vite.ts.bak server\vite.ts
    del server\vite.ts.bak
)

:end
endlocal