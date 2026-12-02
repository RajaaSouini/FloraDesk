export function remplirForm (plante){
    document.getElementById('nom').value = plante.name;
    document.getElementById('exposition').value = plante.exposition ;
    document.getElementById('categorie').value = plante.category ;
    document.getElementById('quantite').value = plante.quantity ;
    document.getElementById('prix').value = plante.price ;
    document.getElementById('image').value = plante.image ;

    document.querySelector('aside').dataset.editId = plante.id ;
}

export function viderForm(){
    document.getElementById('nom').value = "";
    document.getElementById('exposition').value = "" ;
    document.getElementById('categorie').value = "" ;
    document.getElementById('quantite').value ="" ;
    document.getElementById('prix').value = "" ;
    document.getElementById('image').value = "" ;

    delete document.querySelector('aside').dataset.editId ;

}