# Logiciel de maths — TURBO RACE

Jeu arcade 3D sur navigateur, serveur Node.js autoritaire, 16 pilotes, 15 pistes procédurales, bots 1–10, nitro, contacts entre voitures, salons privés et mode solo.

Le jeu est directement visible sur la page d’accueil. Le site nécessite un serveur Node.js.

## Jouer localement
Installe Node.js 22, ouvre un terminal dans ce dossier, puis `npm install` et `npm start`. Ouvre http://localhost:3000. Pour tester plusieurs joueurs, ouvre plusieurs onglets, crée un salon, puis rejoins avec son code et son mot de passe.

## Jouer à distance
Dépose le contenu de ce dossier dans un dépôt GitHub privé ou public. Sur Render, crée un Web Service Node relié au dépôt (ou utilise le fichier render.yaml en Blueprint). Commande de build : `npm install`, démarrage : `npm start`. Le service doit prendre en charge WebSocket et rester sur une seule instance. Partage son URL HTTPS avec tes amis, puis le code du salon et le mot de passe. Le coût et les conditions dépendent de l'hébergeur. Autre possibilité : héberger le Dockerfile sur un serveur compatible avec WebSocket.

## Commandes
ZQSD, WASD ou flèches ; Maj ou Espace pour le nitro. Boutons tactiles sur téléphone. Trois tours ; premier arrivé gagnant. L'hôte choisit le circuit et la difficulté puis lance la course.

## Limites
Conduite arcade guidée par la piste, pas de simulation automobile libre ; sauts et loopings procéduraux, wall rides assistés. Pas de compte ni de sauvegarde persistante. Les salons disparaissent au redémarrage du serveur. Hébergement non effectué. Les vérifications locales de syntaxe et de géométrie ne remplacent pas un test navigateur ou multijoueur réel.
