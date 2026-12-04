let idEnEdit = null ;//mode ajout

export function envoyeridEnEdit(){
    return idEnEdit ;
}
export function avoirIdEnEdit(id){
    idEnEdit = id ;
}
export function remplirForm (plante){
    document.getElementById('nom').value = plante.name;
    document.getElementById('exposition').value = plante.exposition ;
    document.getElementById('categorie').value = plante.category ;
    document.getElementById('quantite').value = plante.quantity ;
    document.getElementById('prix').value = plante.price ;
    
    idEnEdit = plante.id ;
}

export function viderForm(){
    document.getElementById('nom').value = "";
    document.getElementById('exposition').value = "" ;
    document.getElementById('categorie').value = "" ;
    document.getElementById('quantite').value ="" ;
    document.getElementById('prix').value = "" ;
    document.getElementById('image').value = "" ;      
    idEnEdit = null ;

    document.querySelectorAll('.error-msg').forEach(el => el.textContent = "");
}