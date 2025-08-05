import sunIcon from "./src/assets/sun.png"
import humidityIcon from "./src/assets/humidity.png"
import snowIcon from "./src/assets/snow.png"
import stormIcon from "./src/assets/storm.png"
import drizzIcon from "./src/assets/drizz.png"
import windIcon from "./src/assets/wind.png"
import cloudy from "./src/assets/cloudy.png"
import searchIcon from "./src/assets/search.png"
import PropTypes from "prop-types";
import { useEffect, useState } from "react"

const WeatherDetails = ({icon,temp,city,country,lat,log,humid,wind})=>{
    return (<>
    <div className="image">
        <img src={icon} alt="Image" />
    </div>
    <div className="temp">
        {temp}°C
    </div>
    <div className="location">
        {city}
    </div>
    <div className="country">
        {country}
    </div>
    <div className="cord">
        <div>
            <span className="lat">latitude</span>
            <span>{lat}</span>
        </div>
           <div>
            <span className="log">longtitude</span>
            <span>{log}</span>
        </div>
        </div>
        <div className="data-container">
            <div className="element">
                <img src={humidityIcon} alt="" className="icon"/>
                <div className="data">
                    <div className="percent">
                        {humid}
                    </div>
                    <div className="text">
                        Humidity
                    </div>
                </div>
            </div>

             <div className="element">
                <img src={windIcon} alt="" className="icon"/>
                <div className="data">
                    <div className="percent">
                     {wind}
                    </div>
                    <div className="text">
                        Wind
                    </div>
                </div>
            </div>
           </div>
    
    </>)
}
WeatherDetails.propTypes = {
    icon: PropTypes.string.isRequired,
    temp: PropTypes.number.isRequired,
    city: PropTypes.string.isRequired,
    country: PropTypes.string.isRequired,
    lat: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    log: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    humid: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    wind: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
// 1b44072b15bd0b3db41365abe430e0ed

const App = () => {
    const[icon, setIcon] = useState(snowIcon);
    const[temp, setTemp] = useState(0);
    const[city, setCity] = useState("");
    const[country, setCountry] = useState("");
    const[lat, setLat] = useState("0");
    const[log, setLog] = useState("0");
    const[humid, setHumid] = useState("100%");
    const[wind, setWind] = useState("10 km/hr");

    const [cityNotFound , setCityNotFound] = useState(false);
    const [loading , setLoading] = useState(false);
    const [Error , setError] = useState(false);

     
    const weatherIconMap = {
        "01d" :sunIcon,
        "01n" :sunIcon,
        "02d" :cloudy,
        "02n" :cloudy,
        "03d" : drizzIcon,
        "03n" : drizzIcon,
        "04d" : drizzIcon,
        "04d" : drizzIcon,
        "09n" : stormIcon,
        "09d" : stormIcon,
        "10d" : stormIcon,
        "10d" : stormIcon,
        "13d" : snowIcon,
        "13n" : snowIcon,
    }
    const search = async ()=>{
    setLoading(true)
    let apikey = "1b44072b15bd0b3db41365abe430e0ed"
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${apikey}&units=Metric`;
     
    try{
       let res = await fetch(url);
       let data = await res.json();
       if(data.cod == "404"){
        console.error("City Not Found");
        setCityNotFound(true);
        setLoading(false);
        return;
       }

       setHumid(data.main.humidity);
       setWind(data.wind.speed);
       setTemp(Math.floor(data.main.temp));
       setCity(data.name);
       setCountry(data.sys.country);
       setLat(data.coord.lat)
       setLog(data.coord.lon);
       const weathercode = data.weather[0].icon;
       setIcon(weatherIconMap[weathercode] || sunIcon)
       setCityNotFound(false);

    }catch(err){
        console.error("Error occured",err.message);
        setError(true);
    }finally{
       setLoading(false);
    }
    };

const [text , setText] = useState("chennai")
const handleCity = (e) =>{
    let  cityName =e.target.value;
     setText(cityName);
};
const handleSearch = (e) =>{
    if(e.key == "Enter"){
        search()
    }
}
useEffect(()=>{
    search();
},[]);

  return (
    <div className="container"> 
      <div className="input-container">
        <input type="text" className="cityInput" onChange={handleCity}
        placeholder="Search city" value={text} onKeyDown={handleSearch}/>
        <div className="search-icon" onClick={()=>{search()}}>
            <img src={searchIcon} alt="search"  />
        </div>
      </div>
      
      {loading &&<div className="load-msg">Loading...</div>}
      {Error && <div className="err-msg">Error while Fetching data</div>}
      {cityNotFound && <div className="not-found">   City Not Found</div>}

      { !loading && !cityNotFound && <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} humid={humid} wind={wind}/>}
      <p className="cpy-right">Designed by Ragul S</p>
    </div>
  )
}

export default App
