
const cardWeaher = document.querySelector('#weather-card');

//positionner une ville exactement 

export async function getCoordinates(city) {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`);

    const data = await res.json();
    return data.results[0];
}

//tester la fonction getCoordinates
//getCoordinates('Marrakech').then(console.log);

//voir maintenant la meteo d un endroit precis 
export async function getWeather(latitude , longitude){
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`);

    const data = await res.json();
    return data.current ;
}

export function showWeather(current , cityName){
    
    cardWeaher.innerHTML = `
        <p class="text-3xl font-bold">${cityName} ${current.temperature_2m}</p>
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
}



export async function searchWeather(city){
    const place = await getCoordinates(city);

    if(!place){
        cardWeaher.textContent = "Ville introuvable";
        return;
    }

    const current = await getWeather(place.latitude , place.longitude);
    showWeather(current , place.name);
}







