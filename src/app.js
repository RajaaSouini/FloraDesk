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
import {searchWeather } from "./utils/weather.js";

export const ArrayDataPrincipale =chargerPlantes() ?? await chargerData();
// export const ArrayDataPrincipale =chargerPlantes() ;
const btnAjout = document.getElementById('btn-ajout');
const fermerModal = document.getElementById('fermerModal');

function init(){
    showLoader();
    try{
        //afficher les cartes
        renderPlantes();
        rechercher();
        statistiques();
        //weather affichage
        const weatherForm = document.querySelector('#weather-form');
        const weatherInput = document.querySelector('#weather-input');

        searchWeather('Safi');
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
    }finally{
        hideLoader();
    }
}
init();
