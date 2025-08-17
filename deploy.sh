#!/bin/bash

echo "🚀 Déploiement de MarcoAssistance sur GitHub Pages"
echo "=================================================="

# Vérification des prérequis
echo "🔍 Vérification des prérequis..."

if ! command -v git &> /dev/null; then
    echo "❌ Git n'est pas installé. Installez-le depuis https://git-scm.com/"
    exit 1
fi

if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI n'est pas installé. Installez-le depuis https://cli.github.com/"
    echo "   Ou utilisez : brew install gh"
    exit 1
fi

# Vérification de l'authentification GitHub
echo "🔐 Vérification de l'authentification GitHub..."
if ! gh auth status &> /dev/null; then
    echo "❌ Vous n'êtes pas connecté à GitHub."
    echo "   Connectez-vous avec : gh auth login"
    exit 1
fi

echo "✅ Prérequis OK"

# Initialisation du repository git local
echo "📁 Initialisation du repository local..."
git init
git add .
git commit -m "🎉 Initial commit - MarcoAssistance App

✨ Features:
- PWA pour gestion d'expertises judiciaires
- Drag & drop de fichiers Word
- Extraction automatique des dates limites
- Gestion des statuts de relecture
- Sauvegarde/import de la base de données
- Interface responsive avec logo MarcoAssistance

🔧 Technologies:
- HTML5, CSS3, JavaScript (Vanilla)
- PWA avec Service Worker
- LocalStorage pour persistance des données

📱 Installable sur mobile et desktop"

git branch -M main

echo "✅ Repository local initialisé"

# Création du repository GitHub et push
echo "🌐 Création du repository GitHub..."
gh repo create MarcoAssistance --public --push --source=. --description "Application PWA pour gérer et suivre les expertises judiciaires"

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de la création du repository GitHub"
    exit 1
fi

echo "✅ Repository GitHub créé et code pushé"

# Activation de GitHub Pages
echo "📄 Activation de GitHub Pages..."
sleep 3  # Attendre que le repo soit bien créé
gh repo edit i3ak4/MarcoAssistance --enable-pages --pages-branch=main --pages-path=/

if [ $? -ne 0 ]; then
    echo "⚠️  Impossible d'activer Pages automatiquement. Activez-le manuellement :"
    echo "   1. Allez sur https://github.com/i3ak4/MarcoAssistance/settings/pages"
    echo "   2. Source: Deploy from a branch"
    echo "   3. Branch: main, Folder: / (root)"
    echo "   4. Cliquez Save"
else
    echo "✅ GitHub Pages activé"
fi

echo ""
echo "🎉 Déploiement terminé !"
echo "========================================"
echo "📂 Repository : https://github.com/i3ak4/MarcoAssistance"
echo "🌐 Site web   : https://i3ak4.github.io/MarcoAssistance/"
echo ""
echo "⏱️  Le site sera disponible dans 2-3 minutes"
echo "💡 L'application est installable comme PWA sur mobile et desktop"
echo ""