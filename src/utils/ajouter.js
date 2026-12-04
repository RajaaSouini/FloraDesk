import { ArrayDataPrincipale } from "../app.js";
import { sauvegarderPlantes } from "../services/storage.js";
import { renderPlantes } from "../ui/cards.js";
import { HideModal } from "../ui/modal.js";
import { envoyeridEnEdit, viderForm } from "./formulaire.js";
import { statistiques } from "./statistique.js";

export function ajouterPlante(){
    const containerForm = document.querySelector('aside');             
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

        //recuperation des valeurs 
        const nom = document.getElementById('nom').value.trim();
        const exposition = document.getElementById('exposition').value;
        const categorie = document.getElementById('categorie').value;
        const quantite = document.getElementById('quantite').value;
        const prix = document.getElementById('prix').value;
        
        //regex 
        const regTexte =/^[a-zA-ZÀ-ÿ\s'-]{3,30}$/;
        const regQte = /^\d{0,5}$/;
        const regPrix = /^\d+(?:[.,]\d{1,2})?$/;

        //spans errors
        const errorNom = document.getElementById('nom-error');
        const expError = document.getElementById('exp-error');
        const categError = document.getElementById('categ-error');
        const qteError = document.getElementById('qnt-error');
        const prixError = document.getElementById('prix-error');
        //reinitialiser les erreurs
        [errorNom , expError , categError , qteError , prixError].forEach(e => e.textContent = "");

        let valide = true ;

        if(!regTexte.test(nom)){
            errorNom.textContent="Veuillez entrer un nom qui contient des lettres ";
            valide = false ;
        }

        if(!regTexte.test(exposition)){
            expError.textContent = "Veuillez entrer un nom qui contient des lettres espce et _ valide";
            valide = false ;
        }

        if(!regQte.test(quantite)){
            qteError.textContent = "Juste un nombre entier naturel est acceptable";
            valide = false;
        }

        if(!regPrix.test(prix)){
            prixError.textContent = "Juste un entier relative est acceptable , et . acceptable";
            valide = false ;
        }

        if(!valide) return ;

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
        
        renderPlantes();
        statistiques();
        HideModal();
        viderForm();   

        sauvegarderPlantes(ArrayDataPrincipale);

    })
}