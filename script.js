let city = document.querySelector(".city");
let temp = document.querySelector(".temp");
let des = document.querySelector(".description");
let input = document.querySelector("input");
let searchBtn = document.querySelector("button");
let form = document.querySelector("form");
let img = document.querySelector(".img")
let cityName = document.querySelector(".city")
let humidity = document.querySelector(".humi")
let wind = document.querySelector(".wind")
let rain = document.querySelector(".rain")
let API_key = "4ad2c483c771b9d6625fbeba6241c328";

const hours = new Date().getHours();

if (hours >= 6 && hours < 18) {
  document.body.classList.add("day");
} else {
  document.body.classList.add("night");
}



const getData = async(city)=>{
    let api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}&units=metric`
    let res = await fetch(api)
    let data = await res.json()
    console.log(data);
    return showData(data)
}

const showData = (data)=>{
console.log(data);
const IMG_URL = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;


cityName.innerHTML = data.name
temp.innerHTML = Math.floor(data.main.temp)+"℃"
img.src = IMG_URL
des.innerHTML = data.weather[0].description
humidity.innerHTML = data.main.humidity+"%"
wind.innerHTML = data.wind.speed + "km/h"
}

form.addEventListener("submit",(e)=>{
   getData(input.value)
     e.preventDefault()
     input.value = ""
    console.log(input.value);
})


const loader = document.querySelector(".loader");

loader.style.display = "block"; // before fetch

// AFTER data loaded successfully
loader.style.display = "none";

getData("bhopal")