export async function chargerData(){
    const response = await fetch ('./data/data.json');

    if(!response.ok){
        throw new Error('Ereur HTTP ' , response.status);
    }

    const data = await response.json();
    return data.plants ;
}

