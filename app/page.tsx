import CryptoChart from '../components/CryptoChart';
import PokemonChart from '../components/PokemonChart';
import PopulationChart from '../components/PopulationChart';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', padding: '40px' }}>
      
      <h1 style={{ textAlign: 'center', marginBottom: '40px', color: '#333' }}>
        Tarea APIS con Integración "Chart Js"
      </h1>

      {/* Grid Container: Esto hace que se vean ordenados */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        
        {/* Gráfico 1 */}
        <CryptoChart />

        {/* Gráfico 2 */}
        <PokemonChart />

        {/* Gráfico 3 */}
        <PopulationChart />

      </div>
    </main>
  );
}