import { ArrayDataPrincipale } from "../app.js";
import { sauvegarderPlantes } from "../services/storage.js";
import { renderPlantes } from "../ui/cards.js";
import { ShowModal } from "../ui/modal.js";
import { remplirForm } from "./formulaire.js";
import { statistiques } from "./statistique.js";

const confirmation = document.getElementById('confirmation'); 
let idAsupprimer = null ;


export function actions(){
    document.addEventListener('click' , (event)=>{

        const btnClique = event.target.closest('button');
        if(!btnClique) return ;   

        const action = btnClique.dataset.action ;

        if(action === "oui" || action === "non"){
            if(action === "oui" && idAsupprimer !== null){
                const index = ArrayDataPrincipale.findIndex((p) => String(p.id) === idAsupprimer);
                if(index !== -1){
                    ArrayDataPrincipale.splice(index , 1);
                    sauvegarderPlantes(ArrayDataPrincipale);
                    renderPlantes();
                    statistiques();
                }
            }
            idAsupprimer = null ;
            confirmation.classList.add('hidden');
            return ;
        }
        const elemClique = btnClique.closest('[data-id]');
        if(!elemClique) return ; 
        
        const index = ArrayDataPrincipale.findIndex((p) => String(p.id) === elemClique.dataset.id);
        if(index === -1) return ;

        if(action === "supprimer"){ 
            idAsupprimer = elemClique.dataset.id ;
            confirmation.classList.remove('hidden');
        }

        if(action === "modifier"){
            const plante = ArrayDataPrincipale[index];        
            remplirForm(plante);
            ShowModal();
        }
    })
}
