# WeatherNow 🌤️

WeatherNow est une application web de tableau de bord météo responsive.  
Elle permet de rechercher les conditions météorologiques actuelles de n'importe quelle ville dans le monde et conserve un historique des dernières recherches.

Ce projet propose deux versions distinctes :
1. Version Statique — HTML, CSS, JavaScript natif  
2. Version React — Application moderne utilisant Vite, Components et Hooks

---

## 🚀 Fonctionnalités

- Recherche météo en temps réel (API OpenWeatherMap)
- Température, description, humidité, vent, icône météo
- Historique des 5 dernières recherches
- Interface responsive (mobile → desktop)

---

## 📂 Structure du Projet

    WeatherNow/
    ├── static-version/     # Version HTML/CSS/JS
    └── react-version/      # Version React (Vite)

---

## ⚙️ Installation et Configuration

Obtenez une clé API gratuite sur : https://openweathermap.org/api

---

## 🔧 1. Version Statique (HTML / JavaScript)

1. Ouvrez le fichier :
    
        static-version/script.js

2. Remplacez la ligne :

        const API_KEY = 'add_your_key_here';

   par votre clé API.

3. Ouvrez simplement index.html dans votre navigateur.

---

## ⚛️ 2. Version React (Vite)

1. Dans votre terminal :

        cd react-version

2. Installez les dépendances :

        npm install

3. Créez un fichier .env à la racine contenant :

        VITE_API_KEY=add_your_key_here
        VITE_API_URL=https://api.openweathermap.org/data/2.5/weather

4. Lancez le serveur :

        npm run dev

---

## 🛠 Technologies Utilisées

Version Statique :  
- HTML5  
- CSS3  
- JavaScript ES6+ (Fetch API)

Version React :  
- React  
- Vite  
- Hooks (useState, useEffect)  
- Fetch API

API : OpenWeatherMap

---

## 📜 Licence

Ce projet est libre d’utilisation pour l’apprentissage, la modification et l’expérimentation.
