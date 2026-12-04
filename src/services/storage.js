export function sauvegarderPlantes(tableau){
    localStorage.setItem('plantes' , JSON.stringify(tableau));
}

export function chargerPlantes(){
    const data = localStorage.getItem('plantes');
    return data ? JSON.parse(data) : null;
}