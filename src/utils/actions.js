import { ArrayDataPrincipale } from "../app.js";
import { renderPlantes } from "../ui/cards.js";

export function actions(){
    document.addEventListener('click' , (event)=>{

        const btnClique = event.target.closest('button');
        if(!btnClique) return ;

        const elemClique = btnClique.closest('[data-id]');
        if(!elemClique) return ;

        const index = ArrayDataPrincipale.findIndex((p) => String(p.id) === elemClique.dataset.id);
        if(index === -1) return ;

        const action = btnClique.dataset.action ;

        // if(action === "modifier"){
 
        // }
        if(action === "supprimer"){
            
            ArrayDataPrincipale.splice(index , 1);
            renderPlantes();
        }
    })
}