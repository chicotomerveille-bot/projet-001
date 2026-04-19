# Video Transcript Helper (Chrome Extension)

Cette extension Chrome permet de capturer les sous-titres d'une vidéo en cours de lecture (track de sous-titres HTML5 et captions YouTube visibles), puis de télécharger la transcription en `.txt`.

## Installation (mode développeur)

1. Ouvrir `chrome://extensions`.
2. Activer le **mode développeur**.
3. Cliquer sur **Load unpacked** / **Charger l'extension non empaquetée**.
4. Sélectionner ce dossier.

## Utilisation

1. Ouvrir une page vidéo (ex: YouTube avec sous-titres activés).
2. Cliquer l'icône de l'extension.
3. Cliquer **Démarrer** pour lancer la capture.
4. Cliquer **Arrêter** quand terminé.
5. Cliquer **Télécharger** pour exporter la transcription.

## Limites

- L'extension capture les captions/sous-titres disponibles sur la page.
- Si aucune source de sous-titres n'est accessible, la transcription sera vide.
- Ce prototype ne fait pas de speech-to-text direct sur l'audio brut de l'onglet.
