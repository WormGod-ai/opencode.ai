# OpenCode Web

Version web de l'application de bureau OpenCode AI (v1.15.6).

## Installation

```bash
cd web
npm install  # (optionnel, pas de dépendances requises)
```

## Démarrage

```bash
node server.js
```

Ou double-cliquez sur `start.bat`.

Ouvrez http://localhost:3000 dans votre navigateur.

## Fonctionnalités disponibles

- Interface utilisateur complète (identique à la version desktop)
- Thèmes (clair/sombre)
- Gestion des conversations
- Support des fournisseurs AI (Ollama, OpenAI, Anthropic, etc.)
- Sélecteur de fichiers

## Fonctionnalités non disponibles

- Sidecar AI local (nécessite de configurer un serveur AI externe)
- Intégration WSL
- Presse-papier pour images (limité par le navigateur)
- Mise à jour automatique
- Notifications système
- Intégration terminal

## Configuration du serveur AI

1. Lancez l'application dans votre navigateur
2. Allez dans Paramètres > Serveur
3. Configurez l'URL de votre serveur AI (ex: http://localhost:11434 pour Ollama)

## Notes techniques

- L'API Electron est remplacée par des équivalents navigateur (localStorage, File API, etc.)
- Le routage est en mémoire (MemoryRouter)
- Le thème utilise les variables CSS et localStorage
