function BoilingVerdict({ celsius }) {  
  return (  
    <p className={`text-center font-semibold ${celsius >= 100 ? 'text-red-600' : 'text-green-600'}`}>  
      {celsius >= 100 ? 'The water would boil.' : 'The water would not boil.'}  
    </p>  
  );  
}  

export default BoilingVerdict;  