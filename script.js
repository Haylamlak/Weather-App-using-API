
async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "baa92df7120f49fc50af8b76f8ada1ba"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;



    try{
        const response = await fetch(url)
        const data = await response.json();
        document.getElementById("temp").textContent =`Temperature: ${data.main.temp}°C`
        document.getElementById("desc").textContent = `Condition: ${data.weather[0].description}`;
    }catch(error){
        console.log("Error:",error)
    }
}

[![Netlify Status](https://api.netlify.com/api/v1/badges/1b043bd2-c141-44b4-a851-d080148c3c35/deploy-status)](https://app.netlify.com/projects/haylamlak-portfolio/deploys)



           

