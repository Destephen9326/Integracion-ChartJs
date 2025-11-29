'use client';

import { useState, useEffect } from 'react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function PokemonChart() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      const res = await fetch('https://pokeapi.co/api/v2/pokemon/charizard');
      const data = await res.json();

      const statValues = data.stats.map((s) => s.base_stat);
      const statNames = data.stats.map((s) => s.stat.name);

      setStats({
        labels: statNames,
        datasets: [
          {
            label: 'Stats de Charizard',
            data: statValues,
            backgroundColor: 'rgba(255, 0, 0, 0.2)',
            borderColor: 'rgba(255, 0, 0, 1)',
            borderWidth: 2,
          },
        ],
      });
    };
    fetchPokemon();
  }, []);

  if (!stats) return <p>Cargando Pokémon...</p>;

  return (
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h3 style={{textAlign: 'center'}}>Charizard Stats </h3>
      <Radar data={stats} />
    </div>
  );
}