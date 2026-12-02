import { ArrayDataPrincipale } from "../app.js";
import { sauvegarderPlantes } from "../services/storage.js";
import { renderPlantes } from "../ui/cards.js";
import { ShowModal } from "../ui/modal.js";
import { remplirForm } from "./formulaire.js";
import { statistiques } from "./statistique.js";

export function actions(){
    document.addEventListener('click' , (event)=>{

        const btnClique = event.target.closest('button');
        if(!btnClique) return ;

        const elemClique = btnClique.closest('[data-id]');
        if(!elemClique) return ;

        const index = ArrayDataPrincipale.findIndex((p) => String(p.id) === elemClique.dataset.id);
        if(index === -1) return ;

        const action = btnClique.dataset.action ;
        
        if(action === "supprimer"){  
            
            const confirmer = confirm('voulez vous vraiment supprimer la plante');
            if(confirmer){
                ArrayDataPrincipale.splice(index , 1);
                sauvegarderPlantes(ArrayDataPrincipale);
                renderPlantes();
                statistiques();
            }
            renderPlantes();
        }

        if(action === "modifier"){
            const plante = ArrayDataPrincipale[index];        
            remplirForm(plante);
            ShowModal();
        }
    })
}