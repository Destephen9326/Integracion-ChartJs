'use client';

import { useState, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PopulationChart() {
  const [popData, setPopData] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      const res = await fetch('https://restcountries.com/v3.1/region/south america');
      const data = await res.json();
      
      
      const selected = data.filter(c => ['Argentina', 'Colombia', 'Peru'].includes(c.name.common));

      setPopData({
        labels: selected.map(c => c.name.common),
        datasets: [
          {
            label: 'Población',
            data: selected.map(c => c.population),
            backgroundColor: ['#74b9ff', '#a29bfe', '#fab1a0'],
            borderColor: ['white', 'white', 'white'],
            borderWidth: 2,
          },
        ],
      });
    };
    fetchCountries();
  }, []);

  if (!popData) return <p>Cargando Países...</p>;

  return (
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h3 style={{textAlign: 'center'}}>Población Sudamérica </h3>
      <Doughnut data={popData} />
    </div>
  );
}