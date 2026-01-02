function TemperatureInput({ scale, temperature, onTemperatureChange }) {  
  const scaleNames = { c: 'Celsius', f: 'Fahrenheit' };  
  return (  
    <fieldset className="mb-4">  
      <legend className="text-lg font-medium mb-2">Enter temperature in {scaleNames[scale]}:</legend>  
      <input  
        value={temperature}  
        onChange={(e) => onTemperatureChange(e.target.value)}  
        className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"  
      />  
    </fieldset>  
  );  
}  

export default TemperatureInput;  