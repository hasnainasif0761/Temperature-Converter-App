import { useState } from 'react';  
import TemperatureInput from './components/TemperatreInput';  
import BoilingVerdict from './components/BoilingVerdict';  

function toCelsius(fahrenheit) {  
  return (fahrenheit - 32) * 5 / 9;  
}  

function toFahrenheit(celsius) {  
  return (celsius * 9 / 5) + 32;  
}  

function tryConvert(temperature, convert) {  
  const input = parseFloat(temperature);  
  if (Number.isNaN(input)) return '';  
  return (Math.round(convert(input) * 1000) / 1000).toString();  
}  

function App() {  
  const [temperature, setTemperature] = useState('');  
  const [scale, setScale] = useState('c');  

  const handleCelsiusChange = (value) => {  
    setTemperature(value);  
    setScale('c');  
  };  

  const handleFahrenheitChange = (value) => {  
    setTemperature(value);  
    setScale('f');  
  };  

  const celsius = scale === 'f' ? tryConvert(temperature, toCelsius) : temperature;  
  const fahrenheit = scale === 'c' ? tryConvert(temperature, toFahrenheit) : temperature;  

  return (  
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">  
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">  
        <h1 className="text-2xl font-bold mb-6 text-center">Temperature Converter</h1>  
        <TemperatureInput scale="c" temperature={celsius} onTemperatureChange={handleCelsiusChange} />  
        <TemperatureInput scale="f" temperature={fahrenheit} onTemperatureChange={handleFahrenheitChange} />  
        <BoilingVerdict celsius={parseFloat(celsius)} />  
      </div>  
    </div>  
  );  
}  

export default App;