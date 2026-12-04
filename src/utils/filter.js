import { ArrayDataPrincipale } from "../app.js";
import { renderPlantes } from "../ui/cards.js";
           
export function rechercher(){
    const inputRecherche = document.getElementById('inputRecherche');
    const categorie = document.getElementById('categSearch');
    const triSearch = document.getElementById('nameSearch');

    function apliquerRecherche(){
        const text = inputRecherche.value.toLocaleLowerCase().trim();
        const categ = categorie.value ;
        const tri = triSearch.value ;

        const filtres = ArrayDataPrincipale.filter((pl)=> 
            pl.name.toLowerCase().includes(text) && (categ === '' || pl.category === categ));  
        
        if(tri === "A-Z"){           
            filtres.sort((a,b) => a.name.localeCompare(b.name));

        }else if(tri === "Z-A"){          
            filtres.sort((a,b) => b.name.localeCompare(a.name));      
        }else if(tri === "Prix croissant"){
            filtres.sort((a,b) => a.price - b.price);
        }else if(tri === "Prix décroissant"){
            filtres.sort((a,b) => b.price - a.price);      
        }else if (tri === "stock croissant"){
            filtres.sort((a,b) => a.quantity - b.quantity);
        }else if(tri === "stock décroissant"){
            filtres.sort((a,b) => b.quantity - a.quantity);
        }
        renderPlantes(filtres);
    }

    
    inputRecherche.addEventListener('input' , apliquerRecherche);
    categorie.addEventListener('change' , apliquerRecherche);
    triSearch.addEventListener('change' , apliquerRecherche);
}
