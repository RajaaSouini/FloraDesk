import { ArrayDataPrincipale } from "../app.js";
import { renderPlantes } from "../ui/cards.js";

const categorie = document.getElementById('categSearch');
const nameSearch = document.getElementById('nameSearch');

export function rechercher(){
    const inputRecherche = document.getElementById('inputRecherche');

    inputRecherche.addEventListener('input' , ()=> {
        const text = inputRecherche.value.toLocaleLowerCase().trim();

        const filtres = ArrayDataPrincipale.filter((pl) => pl.name.toLocaleLowerCase().includes(text));
        renderPlantes(filtres);
    })
}
/*

<section class="grid grid-cols-2 lg:grid-cols-4 gap-4 m-4 p-4 bg-white rounded-xl border border-[#A9B8A6]">
            <input id="inputRecherche" type="text" placeholder="Chercher une plante"
                class="col-span-2 w-full border border-[#A9B8A6] rounded-xl p-2 bg-white">

            <select itemid="categSearch" name="categorie" id="categorie"
                    class="w-full border border-[#A9B8A6] rounded-xl p-2 bg-white">
                <option value="">Catégorie : toute</option>
                <option value="">Op1</option>
                <option value="">Op2</option>
                <option value="">Op3</option>
            </select>

            <select itemid="nameSearch" name="tri" id="tri"
                    class="w-full border border-[#A9B8A6] rounded-xl p-2 bg-white">
                <option value="">Nom (A-Z)</option>
                <option value="">A-Z</option>
                <option value="">Z-A</option>
            </select>
        </section>*/