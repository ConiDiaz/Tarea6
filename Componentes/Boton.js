import React from 'react';
import './Boton.css'; // Importa el estilo

// Recibe dos Props: el texto y la función de clic
function Boton({ message, onClickFunction }) {
  
  return (
    <button 
      className="btn-estilo"
      onClick={onClickFunction} // Ejecuta la función pasada (Prop)
    >
      {message} {/* Muestra el texto (Prop) */}
    </button>
  );
}

export default Boton;