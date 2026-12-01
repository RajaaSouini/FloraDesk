import { ArrayDataPrincipale } from "../app.js";
import { renderPlantes } from "../ui/cards.js";
import { HideModal } from "../ui/modal.js";

export function ajouterPlante(){
    const containerForm = document.querySelector('aside');

    // const ajouter = document.getElementById('ajouter');
    // const annuler = document.getElementById('fermerModal');

    containerForm.addEventListener('click' , (event) => {
        event.preventDefault();
        const bouttonClique = event.target.closest('button');
        if(!bouttonClique) return ;


        const action = bouttonClique.dataset.action ;

        if(action === 'fermerModal'){
            HideModal();
            return;
        }

        if(action !== 'ajouter') return ;

        const nom = document.getElementById('nom').value.trim();
        const exposition = document.getElementById('exposition').value;
        const categorie = document.getElementById('categorie').value;
        const quantite = document.getElementById('quantite').value;
        const prix = document.getElementById('prix').value;
        const image = document.getElementById('image');


        const newPlante = {
            "id":`plt-${ Date.now()}`, 
            "name": nom,
            "scientificName": nom,
            "category": categorie,
            "exposition": exposition,
            "watering": "Faible",
            "quantity": quantite,
            "price":prix,
            "image": "https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80"
        }

        ArrayDataPrincipale.push(newPlante);
        renderPlantes();
        HideModal();

    })
}