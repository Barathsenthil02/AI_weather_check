const API_KEY = "e423e18028a8126db0ae3a1cbbadefb5";

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

searchBtn.addEventListener(
"click",
()=>{

const city =
cityInput.value.trim();

if(city){
getWeather(city);
}

});

async function getWeather(city){

try{

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

const response =
await fetch(url);

const data =
await response.json();

if(data.cod !== 200){

alert("City not found");
return;
}

document.getElementById("city")
.textContent = data.name;

document.getElementById("temp")
.textContent =
Math.round(data.main.temp) + "°C";

document.getElementById("description")
.textContent =
data.weather[0].description;

document.getElementById("humidity")
.textContent =
data.main.humidity + "%";

document.getElementById("wind")
.textContent =
Math.round(data.wind.speed)
+ " km/h";

document.getElementById("feels")
.textContent =
Math.round(data.main.feels_like)
+ "°C";

document.getElementById("pressure")
.textContent =
data.main.pressure;

document.getElementById("weatherIcon")
.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

}
catch(error){

console.log(error);

alert(
"Unable to fetch weather."
);

}

}