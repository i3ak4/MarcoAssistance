# MarcoAssistance - Gestionnaire d'Expertises

Application web progressive (PWA) pour gérer et suivre les expertises judiciaires.

🌐 **Accès direct** : https://i3ak4.github.io/MarcoAssistance/

## ✨ Fonctionnalités

- **Drag & Drop** : Glissez vos fichiers .docx directement
- **Extraction automatique** : Détecte les dates limites dans vos documents
- **Gestion des statuts** : Suivez l'avancement des relectures
- **Tri intelligent** : Par date limite, date d'ajout ou nom de fichier
- **Suppression sécurisée** : Avec confirmation pour éviter les erreurs
- **Fonctionne hors ligne** : PWA installable sur mobile et ordinateur

## 🚀 Utilisation

1. Ouvrez l'application dans votre navigateur
2. Glissez vos fichiers Word (.docx) dans la zone prévue
3. L'application extrait automatiquement la date limite du format : `(date limite de remise du rapport : DD/MM/YYYY)`
4. Changez le statut selon l'avancement : Nouveau → 1ère relecture → 2ème relecture → 3ème relecture → Terminé
5. Utilisez les filtres pour voir uniquement les expertises en cours ou terminées
6. Triez par date limite pour prioriser les plus urgentes

## 💾 Stockage

Les données sont sauvegardées localement dans votre navigateur. Aucune information n'est envoyée sur internet.

## 📱 Installation

Sur mobile ou ordinateur, vous pouvez installer l'application :
- **Chrome/Edge** : Cliquez sur l'icône "Installer" dans la barre d'adresse
- **Safari** : Partager → Ajouter à l'écran d'accueil
- **Firefox** : Menu → Installer cette application

## 🔧 Développement

```bash
# Cloner le repository
git clone https://github.com/i3ak4/MarcoAssistance.git

# Ouvrir index.html dans un navigateur
# Ou utiliser un serveur local pour tester la PWA
python -m http.server 8000
```

## 📂 Structure

```
Marco/
├── index.html          # Page principale
├── style.css           # Styles et design
├── script.js           # Logique de l'application
├── manifest.json       # Configuration PWA
├── sw.js              # Service Worker
├── icon-192.png       # Icône 192x192
└── icon-512.png       # Icône 512x512
```