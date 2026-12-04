
const cardWeaher = document.querySelector('#weather-card');
const description = document.getElementById('description');
//positionner une ville exactement 

export async function getCoordinates(city) {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`);

    const data = await res.json();
    console.log(data);
    return data.results[0];
}

//tester la fonction getCoordinates
//getCoordinates('Marrakech').then(console.log);

//voir maintenant la meteo d un endroit precis 
export async function getWeather(latitude , longitude){
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`);

    const data = await res.json();
    return data.current ;
}

export function showWeather(current , cityName){
     cardWeaher.innerHTML = `
        <p class="text-3xl font-bold">${cityName} ${current.temperature_2m} °C</p>
        <div class="flex flex-col gap-4">
            <div class="flex gap-2">
                <p>Vent</p>
                <span class="font-bold">${current.wind_speed_10m} Km/h</span>
            </div>
            <div class="flex gap-2">
                <p>Pluie</p>
                <span class="font-bold">${current.precipitation} mm</span>
            </div>
        </div>
    `;
    description.textContent = `${getWeatherDescription(current.weather_code)}`;

}



export function chargerVille(){
    return localStorage.getItem('dernierVille') ?? "safi" ;
}

export async function searchWeather(city){
    const place = await getCoordinates(city);

    if(!place){
        cardWeaher.textContent = "Ville introuvable";
        return;
    }

    const current = await getWeather(place.latitude , place.longitude);
    showWeather(current , place.name);

    localStorage.setItem('dernierVille' , place.name);
}

export function getWeatherDescription(code){
    if(code === 0){
        return "Le ciel est bien clair";
    }else if(code >= 1 && code <= 3){
        return "Le temps est nuageux";
    }else if(code >= 45 && code <= 48){
        return "Il y a du brouillard";
    }else if(code >= 51 && code <= 67){
        return "Il pleut actuellement";
    }else if(code >= 71 && code <= 77){
        return "Il neige actuellement";
    }else if(code >= 80 && code <= 82){
        return "Il y a des averses de pluie";
    }else if(code === 85 ||code === 86){
        return "Il y a des averses de neige";
    }else if(code >= 95 && code <= 99){
        return "Un orage est en cours";
    }else{
        return "Les conditions météos sont inconnus";
    }
}







