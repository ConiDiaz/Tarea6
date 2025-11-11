import Contador from './components/Contador'; // Importamos el componente
// Opcional: Puedes borrar la línea 'import './App.css';' si quieres.

function App() {
  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Tarea 6: Práctica de Hooks y Props</h1>
      
      {/* Usamos el componente Contador */}
      <Contador /> 
      
      <hr style={{width: '60%', margin: '20px auto'}} />
      
      {/* ¡Lo usamos de nuevo! Cada uno será independiente. */}
      <Contador />
    </div>
  );
}

export default App;