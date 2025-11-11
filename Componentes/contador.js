import React, { useState, useEffect } from 'react';
import Boton from './Boton'; // Importa el componente hijo
import './Contador.css'; // Importa el estilo

function Contador() {
  // 1. HOOK useState (Memoria): Inicializa la cuenta en 0
  const [cuenta, setCuenta] = useState(0);

  // 2. HOOK useEffect (Vigilante): Se ejecuta cuando 'cuenta' cambia
  useEffect(() => {
    console.log(`[useEffect] El valor de la cuenta cambió a: ${cuenta}`);
    document.title = `Contador: ${cuenta}`; 
  }, [cuenta]); // Vigila solo la variable 'cuenta'

  const incrementar = () => {
    setCuenta(cuenta + 1);
  };

  const decrementar = () => {
    setCuenta(cuenta - 1);
  };

  return (
    <div className="contador-container">
      <h3>Contador con Hooks</h3>
      <p>Valor Actual: <strong>{cuenta}</strong></p>
      
      <div className="btn-grupo">
        {/* Usamos Boton, pasándole las funciones y textos como Props */}
        <Boton 
          message="Aumentar (+)" 
          onClickFunction={incrementar} 
        />
        
        <Boton 
          message="Disminuir (-)" 
          onClickFunction={decrementar} 
        />
      </div>
    </div>
  );
}

export default Contador;