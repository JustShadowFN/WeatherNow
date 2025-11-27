const API_KEY = "03a75b545818fd3d5884af675b5937dc";
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const input = document.getElementById('city-input');
const homeView = document.getElementById('view-home');
const histView = document.getElementById('view-history');
const list = document.getElementById('history-list');

document.getElementById('btn-home').onclick = () => {
    homeView.style.display = 'block';
    histView.style.display = 'none';
};
document.getElementById('btn-history').onclick = () => {
    homeView.style.display = 'none';
    histView.style.display = 'block';
    renderHistory();
};

document.getElementById('search-btn').onclick = () => getWeather(input.value);

async function getWeather(city) {
    if(!city) return;
    
    try {
        const res = await fetch(`${API_URL}?q=${city}&units=metric&lang=fr&appid=${API_KEY}`);
        if(!res.ok) throw new Error();
        const data = await res.json();

        document.getElementById('error-msg').style.display = 'none';
        document.getElementById('weather-card').style.display = 'block';
        document.getElementById('w-city').innerText = data.name;
        document.getElementById('w-temp').innerText = Math.round(data.main.temp) + "°C";
        document.getElementById('w-desc').innerText = data.weather[0].description;

        saveHistory(city);
    } catch {
        document.getElementById('error-msg').style.display = 'block';
        document.getElementById('weather-card').style.display = 'none';
    }
}

function saveHistory(city) {
    let hist = JSON.parse(localStorage.getItem('hist')) || [];
    if(!hist.includes(city)) {
        hist.unshift(city);
        localStorage.setItem('hist', JSON.stringify(hist));
    }
}

function renderHistory() {
    let hist = JSON.parse(localStorage.getItem('hist')) || [];
    list.innerHTML = hist.map(city => `<li>${city}</li>`).join('');
    list.querySelectorAll('li').forEach(li => {
        li.onclick = () => {
            input.value = li.innerText;
            document.getElementById('btn-home').click();
            getWeather(li.innerText);
        };
    });
}