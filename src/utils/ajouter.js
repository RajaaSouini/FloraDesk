import { ArrayDataPrincipale } from "../app.js";
import { renderPlantes } from "../ui/cards.js";
import { HideModal } from "../ui/modal.js";
import { avoirIdEnEdit, envoyeridEnEdit, viderForm } from "./formulaire.js";
import { statistiques } from "./statistique.js";

export function ajouterPlante(){
    const containerForm = document.querySelector('aside');

    // const ajouter = document.getElementById('ajouter');
    // const annuler = document.getElementById('fermerModal');

    containerForm.addEventListener('click' , (event) => {   
        const bouttonClique = event.target.closest('button');
        if(!bouttonClique) return ;
        event.preventDefault();


        const action = bouttonClique.dataset.action ;

        if(action === 'fermerModal'){
            viderForm();
            HideModal();
            return;
        }

        if(action !== 'ajouter') return ;

        const nom = document.getElementById('nom').value.trim();
        const exposition = document.getElementById('exposition').value;
        const categorie = document.getElementById('categorie').value;
        const quantite = document.getElementById('quantite').value;
        const prix = document.getElementById('prix').value;
        
        const idEdit = envoyeridEnEdit();
        if(idEdit){
            const index = ArrayDataPrincipale.findIndex((p) => p.id === idEdit);

            if(index !== -1){
                ArrayDataPrincipale[index] = {
                    ...ArrayDataPrincipale[index],
                    name : nom ,
                    exposition : exposition ,
                    category : categorie ,
                    quantity : quantite ,
                    price : prix
                }
            }
        }else{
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
        }

        // const newPlante = {
        //     "id":`plt-${ Date.now()}`, 
        //     "name": nom,
        //     "scientificName": nom,
        //     "category": categorie,
        //     "exposition": exposition,
        //     "watering": "Faible",
        //     "quantity": quantite,
        //     "price":prix,
        //     "image": "https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80"
        // }

        
        // ArrayDataPrincipale.push(newPlante);
        
        //delete containerForm.dataset.editId ;

        // ArrayDataPrincipale.push(newPlante);
        renderPlantes();
        statistiques();
        HideModal();
        viderForm();

    })
}