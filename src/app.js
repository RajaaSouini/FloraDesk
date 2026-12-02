import { chargerData } from "./services/api.js";
import { chargerPlantes } from "./services/storage.js";
import { renderPlantes } from "./ui/cards.js";
import { HideModal, ShowModal } from "./ui/modal.js";
import { actions } from "./utils/actions.js";
import { ajouterPlante } from "./utils/ajouter.js";
import { rechercher } from "./utils/filter.js";
import { viderForm } from "./utils/formulaire.js";
import { statistiques } from "./utils/statistique.js";

export const ArrayDataPrincipale =chargerPlantes() ?? await chargerData();
const btnAjout = document.getElementById('btn-ajout');
const fermerModal = document.getElementById('fermerModal');

function init(){
    try{
        //afficher les cartes
       renderPlantes();
       rechercher();
       statistiques();
        //show and hide modal functions
        //btnAjout.addEventListener('click' , ShowModal);
        btnAjout.addEventListener('click' , function(){
            viderForm();
            ShowModal();
        });
        fermerModal.addEventListener('click' , function(){
            viderForm();
            HideModal();
        });
        //appel d ajout 
        ajouterPlante();
        actions();

    }catch(error){
        console.log(error);
    }
}
init();