## Tailwind installation

Initialiser le projet et initialiser les packages 

npm init -y
npm install tailwindcss @tailwindcss/cli
src/input.css     @import "tailwindcss";
package.json     "scripts": {
  "dev": "tailwindcss -i ./src/input.css -o ./src/output.css --watch",
  "build": "tailwindcss -i ./src/input.css -o ./src/output.css --minify"
}
npm run dev


Vert principal (boutons, logo, KPI valeur)		#4d1f1f
Vert foncé (survol des liens) #12301F
Vert feuille (icône du logo)	#C8E6A0
Fond de page	page	#F3F6F0
Cartes et surfaces	white	#FFFFFF
Texte principal	ink	#17231C
Texte secondaire	ink-soft	#39473D
Texte discret	muted	#55645A
Bordure des cartes	line	#DCE4D8
Bordure des champs	line-strong	#A9B8A6
Badge catégorie (fond)	tag	#E8F1DF
Badge exposition (fond)	tag-neutral	#F0F2EE
Validation réussie	success	#1F6B3A
Stock critique, suppression	danger	#B42318
Texte d'erreur sur fond clair	danger-dark	#8F1C13
Fond d'erreur	danger-bg	#FDECEA
Bordure d'erreur	danger-line	#E6B8B4
Chargement (squelette)	skeleton	#E6ECE3
Fond météo	weather-bg	#E2EEF8
Texte et bouton météo	weather	#123A5E
Bordure du champ météo	weather-line	#8FB2D1
Aloe vera	#E3F0E6
Citronnier	#F6F1D3
Echeveria	#EAE8F3
Menthe verte	#DFF1E4
Monstera	#DCEBDD
Olivier	#E9EDD8
Romarin	#E1EEF0
Sansevieria	#EDF0DC