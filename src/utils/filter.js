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
            // filtres.sort((a,b) =>
            // {
            //     const nom1 = a.name.toLowerCase();
            //     const nom2 = b.name.toLowerCase();
            //     if( nom1 < nom2) return -1 ;
            //     if(nom1 > nom2) return 1 ;
            //     return 0 ;
            // }
            // );
            filtres.sort((a,b) => a.name.localeCompare(b.name));

        }else if(tri === "Z-A"){
            // filtres.sort((a,b) => 
            //     {
            //     const nom1 = a.name.toLowerCase();
            //     const nom2 = b.name.toLowerCase();
            //     if( nom1 > nom2) return -1 ;
            //     if(nom1 < nom2) return 1 ;
            //     return 0 ;
            // }
            // );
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
/*

<select id="nameSearch" name="tri" 
                    class="w-full border border-[#A9B8A6] rounded-xl p-2 bg-white">
                <option value="">Sort plante by</option>
                <option value="A-Z">A-Z</option>
                <option value="Z-A">Z-A</option>
                <option value="Prix décroissant">Prix décroissant</option>
                <option value="Prix croissant">Prix croissant</option>
            </select>>*/