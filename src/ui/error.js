export function showError(message ){
    document.getElementById('error-message').textContent = message;
    document.getElementById('error').classList.remove('hidden');
}

export function hideError(){
    document.getElementById("error").classList.add('hidden');
}