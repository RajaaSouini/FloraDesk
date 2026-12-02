import { ArrayDataPrincipale } from "../app.js";
import { renderPlantes } from "../ui/cards.js";

const nameSearch = document.getElementById('nameSearch');

export function rechercher(){
    const inputRecherche = document.getElementById('inputRecherche');
    const categorie = document.getElementById('categSearch');

    function apliquerRecherche(){
        const text = inputRecherche.value.toLocaleLowerCase().trim();
        const categ = categorie.value ;

        const filtres = ArrayDataPrincipale.filter((pl)=> 
            pl.name.toLowerCase().includes(text) && (categ === '' || pl.category === categ));  
        
        renderPlantes(filtres);
    }

    
    inputRecherche.addEventListener('input' , apliquerRecherche);
    categorie.addEventListener('change' , apliquerRecherche);
}
/*

<select id="categSearch" name="categorie" id="categorie"
                    class="w-full border border-[#A9B8A6] rounded-xl p-2 bg-white">
                <option value="">Catégorie : toute</option>
                <option value="Plante d'intérieur">Plante d'intérieur</option>
                <option value="Arbre fruitier">Arbre fruitier</option>
                <option value="Succulente">Succulente</option>
                <option value="Aromatique">Aromatique</option>
            </select>>*/