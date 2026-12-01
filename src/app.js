import { chargerData } from "./services/api.js";
import { renderPlantes } from "./ui/cards.js";
import { HideModal, ShowModal } from "./ui/modal.js";
import { ajouterPlante } from "./utils/ajouter.js";

export const ArrayDataPrincipale =await chargerData();
const btnAjout = document.getElementById('btn-ajout');
const fermerModal = document.getElementById('fermerModal');

function init(){
    try{
        //afficher les cartes
        renderPlantes();
        //show and hide modal functions
        btnAjout.addEventListener('click' , ShowModal);
        fermerModal.addEventListener('click' , HideModal);
        //appel d ajout 
        ajouterPlante();

    }catch(error){
        console.log(error);
    }
}
init();