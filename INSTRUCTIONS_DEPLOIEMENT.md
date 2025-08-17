# 🚀 Instructions de Déploiement MarcoAssistance

## Étapes à suivre :

### 1. Authentification GitHub (à faire une seule fois)
```bash
cd /Users/leonard/Desktop/Marco
gh auth login --web
```

Puis :
- Allez sur : https://github.com/login/device
- Entrez le code affiché
- Autorisez GitHub CLI

### 2. Lancer le déploiement automatique
```bash
cd /Users/leonard/Desktop/Marco
./deploy.sh
```

## Alternative manuelle si problème :

### 1. Créer le repository sur GitHub.com
- Allez sur https://github.com/i3ak4
- "New repository" → Nom: `MarcoAssistance` → Public → Create

### 2. Uploader les fichiers
Glissez ces 9 fichiers dans le repository :
- index.html
- style.css  
- script.js
- manifest.json
- sw.js
- logo.jpg
- icon-192.png
- icon-512.png
- README.md

### 3. Activer GitHub Pages
- Repository → Settings → Pages
- Source: "Deploy from a branch"
- Branch: "main", Folder: "/ (root)"
- Save

### 4. Attendre 2-3 minutes
URL finale : https://i3ak4.github.io/MarcoAssistance/

## 📱 L'application sera alors :
- ✅ Accessible en ligne
- ✅ Installable comme PWA
- ✅ Avec le logo MarcoAssistance
- ✅ Sauvegarde/import de données