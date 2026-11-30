import { chargerData } from "./services/api.js";
import { renderPlantes } from "./ui/cards.js";

export const ArrayDataPrincipale =await chargerData();

function init(){
    try{
        renderPlantes();
    }catch(error){
        console.log(error);
    }
}
init();