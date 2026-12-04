import { ArrayDataPrincipale } from "../app.js";

export function renderPlantes(liste = ArrayDataPrincipale){
    const containerCards = document.querySelector('#cards-container');

    containerCards.innerHTML = "";

    liste.forEach((plant) => {
    const critique = plant.quantity <= 5 ;
    containerCards.innerHTML += `
        <article data-id="${plant.id}" class="bg-white border border-[#A9B8A6] m-4 p-4 rounded-xl flex flex-col  gap-8 shadow-sm hover:shadow-lg transition">
                <div class="flex gap-4">
                    <img src="${plant.image}" alt="${plant.name}" class="w-[34%] h-[170px] rounded-xl ">
                    <div class="flex flex-col gap-4">
                        <span class=" bg-[#B42318] text-center text-white px-3 py-1 rounded-full ${critique ? 'bg-[#B42318] text-white' : 'invisible'}">Stock critique</span>
                        <div>
                            <h3 class="text-xl font-bold">${plant.name}</h3>
                            <p class="font-mono text-sm">${plant.category}</p>
                            <p class="font-mono">${plant.exposition}</p>
                        </div>
                        <div class="flex  items-center font-bold gap-2">
                            <p class="text-[#B42318]">${plant.quantity} unités /</p>
                            <div class="flex gap-2">   
                                <p>${plant.price} DH</p>       
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex justify-around gap-2">
                    <button class="text-[#1F6B3A] text-xl border border-[#1F6B3A] p-2 rounded-xl w-[50%]" data-action="modifier">Modifier</button>
                    <button class="text-[#B42318] text-xl border border-[#B42318] p-2 rounded-xl w-[50%]" data-action="supprimer">Supprimer</button>
                </div>
            </article>
    `
    }
    );
}

// ${critique ? '<span class="self-start bg-[#B42318] text-xs text-white px-3 py-1 rounded-full ">Stock critique</span>' : ""}
