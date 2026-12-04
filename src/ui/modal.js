const form = document.getElementById('formulaire-ajout');      
const header = document.querySelector('header');         
const main = document.querySelector('main');

export function ShowModal(){
    form.classList.remove('hidden');
    header.classList.add('blur-sm');
    main.classList.add('blur-sm');
}

export function HideModal(){
    form.classList.add('hidden');
    header.classList.remove('blur-sm');
    main.classList.remove('blur-sm');
}