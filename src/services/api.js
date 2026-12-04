const urlApi = './data/data.json' ;
export async function chargerData(){

    const response = await fetch (urlApi);

    if(!response.ok){
        throw new Error('Ereur HTTP ' , response.status);
    }

    const data = await response.json();
    console.log(data);
    return data.plants ;
}


