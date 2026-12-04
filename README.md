# Projet FloraDesk

## Description du projet 
La pépinière FloraDesk, spécialisée dans la culture de plantes ornementales, aromatiques et fruitières, souhaite digitaliser la gestion de son inventaire quotidien. Aujourd'hui, le suivi des stocks se fait encore sur papier, entraînant des erreurs de comptage, des ruptures de stock imprévues et une difficulté à anticiper l'arrosage selon les conditions climatiques locales.

## Technologies utilisés 
HTML5 : Structure sémantique des pages
Tailwind CSS: Mise en page et styles responsives
JavaScript vanilla : Interactivité et logique côté client

## Fonctionnalités principales

```text 
- Affichage du nombre total de références.
- Affichage de la quantité globale en stock.
- Calcul de la valeur financière totale de l'inventaire.
- Affichage des badges de stock critique.
- Chargement des plantes depuis un fichier `data.json`.
- Affichage des plantes sous forme de cartes.
- Ajout d'une nouvelle plante.
- Modification des informations d'une plante.
- Suppression d'une plante avec confirmation.
- Validation des formulaires avec Regex.
- Alerte visuelle lorsque le stock est inférieur ou égal à 5.
- Recherche par nom commun ou scientifique.
- Filtrage des plantes par catégorie.
- Tri par nom (A-Z / Z-A).
- Tri par prix (croissant / décroissant).
- Tri par quantité en stock.
- Sélection ou recherche d'une ville.
- Affichage de la température actuelle.
- Affichage de la vitesse du vent et des précipitations.
- Affichage de conseils d'entretien selon la météo.
- Gestion du chargement et des erreurs de l'API météo.
- Sauvegarde des données dans `localStorage` .
- Sauvegarde de la dernière ville sélectionnée .
- Suivi des dates d'arrosage.
- Module de vente rapide et calcul du chiffre d'affaires.
- Exportation de l'inventaire en CSV .
- Déploiement de l'application en ligne .
```

## Architecture du projet

```text 
FloraDesk/ 
├──assets/
│   ├──images/   images et visuels
│   └──icons/    icons de l'interface
├── data/
│   └──data.json  Données locale de l'application
├──node_modules/
├──src/
│   └──services/
│       ├──api.js   Consommation d'api
│       └──storage.js   Gestion du stockage local(LocaleStorage)
│   └──ui/
│       ├──cards.js  Les cartes plantes
│       └──modal.js  Gestion de la fenetre formulaire
│   └──utils/
│       ├──actions.js   gestion du CRUD
│       ├──ajouter.js   ajout d'une plantes
│       ├──filter.js    filter/tri
│       ├──formulaire.js  remplir & vider form 
│       ├──statistique.js  calculs et statistiques 
│       └──weather.js     Fonctionnalités liées à la météo
├──app.js  point d'entré principal javaScript
├──input.css fichier source tailwind CSS
├──output.css   CSS compilé
├──.gitignore  fichier à ne pas pusher sur github 
├──index.html  page principale HTML
├──package-lock.json 
├──package.json  Dépendances et scripts npm 
└──README.md

```

## Installation et configuration 

### Initaliser le projet et installer Tailwind CSS

```bash 
npm init -y
npm install tailwindcss @tailwindcss/cli
```
### Importer tailwind dans le fichier css source

Ajouter cette ligne dans le fichier input.css

```css 
@import "tailwindcss";
```
### Configurer les scripts dans package.json

Ajouter les commandes de compilation dans la section scripts 

```json 
"scripts": {
  "dev": "tailwindcss -i ./src/input.css -o ./src/output.css --watch",
  "build": "tailwindcss -i ./src/input.css -o ./src/output.css --minify"
}
```
### Lancer le serveur de compilation 

```bash 
npm run dev
```
## Charte graphique 

### Couleurs 

Vert foncé  #12301F      
Fond de page	page	#F3F6F0    
Texte principal		#17231C
Texte secondaire	#39473D
Bordure des cartes	#DCE4D8
Bordure des champs	#A9B8A6
Validation	#1F6B3A
Stock critique	#B42318
Texte d'erreur	#8F1C13
Fond d'erreur	#FDECEA
Bordure d'erreur	#E6B8B4
Fond météo	#E2EEF8
Texte et bouton météo	weather	#123A5E
Bordure du champ météo	#8FB2D1

### font de texte

font-bold / font-mono

## Captures du projet 

La page d'accueil :
![Mon écran](./assets/images/capDesktop.png)

Formulaire d'ajout 
![Mon écran](./assets/images/formAjout.png)

Statistiques
![Mon écran](./assets/images/statiqtique.png)

Carte weather
![Mon écran](./assets/images/weather.png)

Responsivité sur petites tailles 
![Mon écran](./assets/images/tele.png)

Responsivité sur tailles mediums 
![Mon écran](./assets/images/medu.png)
