'use client'; 

import { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function CryptoChart() {
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd'
        );
        const data = await response.json();

        setChartData({
          labels: ['Bitcoin', 'Ethereum', 'Solana'],
          datasets: [
            {
              label: 'Precio (USD)',
              data: [data.bitcoin.usd, data.ethereum.usd, data.solana.usd],
              backgroundColor: ['#F7931A', '#627EEA', '#14F195'], 
              borderColor: 'black',
              borderWidth: 1,
            },
          ],
        });
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    fetchCrypto();
  }, []);

  if (loading) return <p>Cargando Criptos...</p>;

  return (
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h3 style={{textAlign: 'center'}}>Precios Cripto </h3>
      <Bar data={chartData} />
    </div>
  );
}