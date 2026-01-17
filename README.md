# TimeTravel Museum API

API REST développée avec **Node.js**, **Express** et **MongoDB** permettant de gérer un musée de voyage dans le temps.

Elle permet de :
- gérer des timelines (périodes historiques)
- gérer des personnages historiques
- gérer des artefacts
- réserver des voyages dans le temps
- consulter l’historique des voyages

---

## Installation

### Prérequis
- Node.js
- MongoDB
- Git

### Étapes d’installation

1. Cloner le projet
```bash
git clone <url-du-repo>
cd timetravel-api
Installer les dépendances

npm install
Lancer MongoDB
MongoDB doit être accessible sur :

mongodb://localhost:27017/timetravel
Démarrer le serveur

npm run dev
Le serveur démarre sur :

http://localhost:3000
Utilisation
Timelines
Créer une timeline

POST /api/v1/timelines
{
  "name": "Antiquité",
  "startYear": -3000,
  "endYear": 476,
  "era": "Antiquité",
  "description": "Naissance des civilisations"
}
Récupérer toutes les timelines

GET /api/v1/timelines
Characters
Créer un personnage

POST /api/v1/characters
{
  "name": "Jules César",
  "role": "Empereur",
  "birthYear": -100,
  "deathYear": -44,
  "timeline": "TIMELINE_ID",
  "importanceScore": 90
}
Récupérer les personnages

GET /api/v1/characters
Artefacts
Créer un artefact

POST /api/v1/artefacts
{
  "name": "Couronne romaine",
  "description": "Symbole du pouvoir impérial romain",
  "discoveryYear": 1890,
  "originCharacterId": "CHARACTER_ID",
  "timeline": "TIMELINE_ID",
  "isActive": true
}
Voyages
Réserver un voyage

POST /api/v1/voyages/reserver
{
  "userId": "omar",
  "timeline": "TIMELINE_ID",
  "character": "CHARACTER_ID",
  "travelDate": "2030-01-01T10:00:00.000Z"
}
Consulter l’historique des voyages

GET /api/v1/voyages/historique
Tests
Les routes ont été testées avec Postman.
Une collection Postman peut être utilisée pour tester l’ensemble des endpoints.