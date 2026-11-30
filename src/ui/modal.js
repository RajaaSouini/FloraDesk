
const form = document.getElementById('formulaire-ajout');

export function ShowModal(){
    form.classList.remove('hidden');
}

export function HideModal(){
    form.classList.add('hidden');
}