import { ArrayDataPrincipale } from "../app.js";
export function statistiques(){
    //appels
    const plantes = document.getElementById('plantes');
    const stockCritique = document.getElementById('stockCritique');
    const unitesEnStock = document.getElementById('reference');
    const valeurstock = document.getElementById('valeurstock');
    //type de plantes
    const plantesEnStock = ArrayDataPrincipale.length ;
    plantes.textContent = plantesEnStock;
    
    //stock critique
    let critique = 0 ; 
    ArrayDataPrincipale.forEach((el) => {
        if(el.quantity <= 5){
            critique += 1 ;
        }
    });

    stockCritique.textContent = critique ;

    //Unites en stock
    const quantite = ArrayDataPrincipale.reduce((total , elem)=> total + Number(elem.quantity) , 0);
    unitesEnStock.textContent = quantite ;

    // le prix total 
    const prixTot = ArrayDataPrincipale.reduce((total , elem)=> total + Number(elem.quantity) * Number(elem.price) ,0)
    valeurstock.textContent = prixTot + " DH" ;
}

/*
 <div class="font-mono bg-white p-4 rounded-xl border border-[#A9B8A6] ">
                    <p>Références</p>
                    <span id="reference" class="text-2xl">8</span>
                </div>
                <div class="font-mono bg-white  p-4 rounded-xl border border-[#A9B8A6] ">
                    <p>Unités en stock</p>
                    <span id="unites" class="text-2xl">161</span>
                </div>
                <div class="font-mono bg-white p-4 rounded-xl border border-[#A9B8A6] ">
                    <p>Valeur du stock</p>
                    <span id="valeurstock" class="text-2xl">9885 DH</span>
                </div>
                <div class="font-mono bg-white p-4 rounded-xl border border-[#A9B8A6] ">
                    <p>Stock critique</p>
                    <span id="stockCritique" class="text-2xl">3</span>
                </div> */