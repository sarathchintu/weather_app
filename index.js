// let api='https://api.weatherapi.com/v1/current.json?key=196a7dc850cf4acb867110857262302&q=nellore&aqi=yes';

let input=document.querySelector('input');

input.addEventListener('keydown',(event)=>{
    if (event.key=='Enter'){
        let city=input.value.toLowerCase().trim()
        console.log(city)
        if (city){
            weather_data(city)
        }
    }
})


weather_data=async (city)=>{
    try{
        let api=`https://api.weatherapi.com/v1/forecast.json?key=196a7dc850cf4acb867110857262302&q=${city}&days=1`;
        response=await fetch(api);
        data=await response.json();

        let current_time=data.location.localtime
        let last_updates_on=data.current.last_updated;
        let tempInc=data.current.temp_c;
        let tempInf=data.current.temp_f;

        let current_location=document.querySelectorAll('#location');
        current_location.forEach((obj)=>{
            obj.innerText=city.toUpperCase();
        })

        let today=document.querySelector('#current_time');
        today.innerText=current_time;

        let updated=document.querySelector('#updated_time');
        updated.innerText=`updated on: ${last_updates_on}`;

        let temp=document.querySelector('#cfh');
        temp.innerText=`${tempInc}°C || ${tempInf}°FH`;

        let climate_type=document.querySelector('#climate_type');
        climate_type.innerText=`${data.current.condition.text}`;

        let feelsLike=document.querySelector('#feelslike');
        let windSpeed=document.querySelector('#wind');
        let humidity=document.querySelector('#humidity');
        let sunRise=document.querySelector('#sunrise');
        let sunSet=document.querySelector('#sunset');
        let cloudCover=document.querySelector('#cloudcover');

        feelsLike.innerText=`${data.current.feelslike_c}°C / ${data.current.feelslike_f}°F`;

        windSpeed.innerText=`${data.current.wind_mph} mph (${data.current.wind_kph} kph)`;

        humidity.innerText=`${data.current.humidity}%`;

        cloudCover.innerText=`${data.current.cloud}%`;

        sunRise.innerText=`${data.forecast.forecastday[0].astro.sunrise}`;

        sunSet.innerText=`${data.forecast.forecastday[0].astro.sunset}`;

        let forCastCards=document.querySelector('.forcast_blocks')
        let date=new Date();
        let forecast=data.forecast.forecastday[0].hour;
        console.log(forecast)
        let card='';
        forecast.forEach((obj) =>{
            let forcastTime=obj.time.split(" ")[1]
            card+=`
                <div class="forcasteCard">
                <p>${date.getDate()}:${date.getMonth()+1}</p>
                <p>${forcastTime}</p>
                <img src="${obj.condition.icon}"/>
                <p>${obj.temp_c}</p>
                </div>
            `
        })
        forCastCards.innerHTML=card;
        
    }
    catch(error){
        console.error("Error fetching weather data:", error);

        let wrong_city_msg=document.querySelector('.citynotfound');
        wrong_city_msg.style.right="2%";
        setTimeout(()=>{
           wrong_city_msg.style.right="-17%"; 
        },3000)
    }
}






