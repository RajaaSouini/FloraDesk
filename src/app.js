import { chargerData } from "./services/api.js";
import { renderPlantes } from "./ui/cards.js";
import { HideModal, ShowModal } from "./ui/modal.js";

export const ArrayDataPrincipale =await chargerData();
const btnAjout = document.getElementById('btn-ajout');
const fermerModal = document.getElementById('fermerModal');

function init(){
    try{
        renderPlantes();

        btnAjout.addEventListener('click' , ShowModal);
        fermerModal.addEventListener('click' , HideModal);
    }catch(error){
        console.log(error);
    }
}
init();