WeatherNow 🌤️

WeatherNow est une application web de tableau de bord météo responsive.
Elle permet de rechercher les conditions météorologiques actuelles de n'importe quelle ville dans le monde et conserve un historique des dernières recherches.

Ce projet propose deux versions distinctes :

Version Statique — HTML, CSS, JavaScript natif

Version React — Application moderne utilisant Vite, Components et Hooks

🚀 Fonctionnalités

🔍 Recherche en temps réel via l’API OpenWeatherMap

🌡️ Affichage détaillé : température, description, humidité, vent, icône météo

🕘 Historique intégré des 5 dernières recherches

📱 Interface responsive adaptée aux mobiles, tablettes et desktops

📂 Structure du Projet
WeatherNow/
├── static-version/    # Partie 1 : Version HTML/CSS/JS standard
└── react-version/     # Partie 2 : Version React (Vite)

⚙️ Installation et Configuration

Pour utiliser ce projet, vous devez obtenir une clé API gratuite sur :
➡️ https://openweathermap.org/api

🔧 1. Version Statique (HTML / JavaScript)

Ouvrez le fichier suivant :

static-version/script.js


Trouvez la ligne :

const API_KEY = 'add_your_key_here';


Remplacez add_your_key_here par votre propre clé API.

Ouvrez simplement le fichier index.html dans votre navigateur.

⚛️ 2. Version React (Vite)

Ouvrez un terminal dans le dossier :

cd react-version


Installez les dépendances :

npm install


Créez un fichier .env à la racine du projet react-version :

VITE_API_KEY=add_your_key_here
VITE_API_URL=https://api.openweathermap.org/data/2.5/weather


Lancez l'application en mode développement :

npm run dev

🛠 Technologies Utilisées
Version Statique

HTML5

CSS3

JavaScript (ES6+, Fetch API)

Version React

React

Vite

Hooks (useState, useEffect)

Fetch API

API

OpenWeatherMap

📜 Licence

Projet libre d'utilisation pour l'apprentissage, l'expérimentation ou la modification.
