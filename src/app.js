import { chargerData } from "./services/api.js";
import { chargerPlantes } from "./services/storage.js";
import { renderPlantes } from "./ui/cards.js";
import { hideLoader, showLoader } from "./ui/loader.js";
import { HideModal, ShowModal } from "./ui/modal.js";
import { actions } from "./utils/actions.js";
import { ajouterPlante } from "./utils/ajouter.js";
import { rechercher } from "./utils/filter.js";
import { viderForm } from "./utils/formulaire.js";
import { statistiques } from "./utils/statistique.js";
import {chargerVille, searchWeather } from "./utils/weather.js";
import {showError , hideError} from "./ui/error.js"

export let ArrayDataPrincipale = [];
// export const ArrayDataPrincipale =chargerPlantes() ;
const btnAjout = document.getElementById('btn-ajout');
const fermerModal = document.getElementById('fermerModal');

async function init(){
    showLoader();
    hideError();
    try{
       ArrayDataPrincipale = chargerPlantes() ?? await chargerData();
        //afficher les cartes
        renderPlantes();
        rechercher();
        statistiques();
        //weather affichage
        const weatherForm = document.querySelector('#weather-form');
        const weatherInput = document.querySelector('#weather-input');

        searchWeather(chargerVille());
        weatherForm.addEventListener('submit' , (e) => {
            e.preventDefault();
            searchWeather(weatherInput.value.trim())
        });
        //    getCoordinates('Marrakech').then(console.log);
        //    getWeather(32.2994, -9.2372).then(console.log);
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
        showError("Erreur l hors de chargement des cartes");
    }finally{
        hideLoader();
    }
}
init();
