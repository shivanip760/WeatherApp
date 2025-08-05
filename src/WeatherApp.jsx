import SearchBox from './SearchBox'
import InfoBox from "./InfoBox"
import { useState } from 'react'

export default function WeatherApp(){
    let[weatherInfo,setWeatherInfo]=useState({
        city:"Murgud",
        feelsLike:28.96,
        humidity:76,
        temp:26.79,
        tempMin:26.79,
        tempMax:26.79,
        weather:"overcast clouds"
    });
    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    };
    return(
        <div style={{textAlign:"center"}}>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}