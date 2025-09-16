// src/components/Monitor.js
import '@fortawesome/fontawesome-free/css/all.min.css';
import React, { useEffect, useState } from 'react';
import axios from './axiosConfig';
import { CircularProgressbar } from 'react-circular-progressbar';  
import 'react-circular-progressbar/dist/styles.css';  
import { Line } from 'react-chartjs-2'; 
import 'chart.js/auto'; 
const Monitor = () => {
  const [energyData, setEnergyData] = useState(null);
  const [showGraph, setShowGraph] = useState(false);


  useEffect(() => {
    const fetchEnergyData = async () => {
      try {
        const response = await axios.get('/energy/monitor');
        setEnergyData(response.data);
      } catch (error) {
        console.error('Error al obtener datos:', error);
      }
    };

    fetchEnergyData(); 

    const interval = setInterval(fetchEnergyData, 2000);

    return () => clearInterval(interval);
  }, []);
 
  const calculatePercentage = (value, max) => {
    return Math.min((value / max) * 100, 100); 
  };

  const chartData = {
    labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'], // Puedes sustituir por las fechas y horas dinámicas
    datasets: [
      {
        label: 'Voltaje (V)',
        data: [energyData ? energyData.voltage : 0, 50, 75, 100, 120], // Usar valores dinámicos si están disponibles
        borderColor: '#f1c40f',
        backgroundColor: 'rgba(241, 196, 15, 0.2)',
        tension: 0.4,
      },
      {
        label: 'Corriente (A)',
        data: [energyData ? energyData.current : 0, 5, 7, 8, 10], // Usar valores dinámicos si están disponibles
        borderColor: '#3498db',
        backgroundColor: 'rgba(52, 152, 219, 0.2)',
        tension: 0.4,
      },
      {
        label: 'Potencia (W)',
        data: [energyData ? energyData.power : 0, 1000, 1500, 1800, 2000], // Usar valores dinámicos si están disponibles
        borderColor: '#e74c3c',
        backgroundColor: 'rgba(231, 76, 60, 0.2)',
        tension: 0.4,
      },
    ],
  };
  return (
    <div className="monitor-container">
      <h2>Monitoreo de Energía</h2>
      {energyData ? (
        <div className='progress-row'>
          <div className="circular-progress-container">
            <CircularProgressbar
              value={calculatePercentage(energyData.voltage, 110)}
              text={`${energyData.voltage} V`}
              circleRatio={0.5}
              styles={{
                path: { stroke: '#f1c40f', 
                        transform: 'rotate(0.75turn)',
                        transformOrigin: 'center',},
                trail:{ stroke: '#d6d6d6',
                        transform: 'rotate(0.75turn)',
                        transformOrigin: 'center',},
                text: { fill: '#7f8c8d', 
                        fontSize: '16px' },
              }}
            />
            <div class="card">
              <i class="fas fa-bolt icon"></i>
                <div class="label">Voltaje</div>
            </div>
          </div>

          <div className="circular-progress-container">
            <CircularProgressbar
              value={calculatePercentage(energyData.current, 10)} 
              text={`${energyData.current} A`}
              circleRatio={0.5}
              styles={{
                path: { stroke: '#3498db',transform: 'rotate(0.75turn)',
                        transformOrigin: 'center',},
                trail:{ stroke: '#d6d6d6',
                        transform: 'rotate(0.75turn)',
                        transformOrigin: 'center',},
                text: { fill: '#7f8c8d', fontSize: '16px' },
              }}
            />
            <div class="card">
              <i class="fas fa-exchange-alt icon"></i>
                <div class="label">Corriente</div>
            </div>          
            </div>

          <div className="circular-progress-container">
            <CircularProgressbar
              value={calculatePercentage(energyData.power, 2000)} 
              text={`${energyData.power} W`}
              circleRatio={0.5}
              styles={{
                path: { stroke: '#e74c3c', transform: 'rotate(0.75turn)',
                        transformOrigin: 'center', },
                trail:{ stroke: '#d6d6d6',
                        transform: 'rotate(0.75turn)',
                        transformOrigin: 'center',},
                text: { fill: '#7f8c8d', fontSize: '16px' },
              }}
            />
            <div class="card">
              <i class="fas fa-plug icon"></i>
                <div class="label">Potencia</div>
            </div>          
            </div>
        </div>
      ) : (
        <p>Cargando datos...</p>
      )}
      <div className="view-graph">
        {/* Enlace para mostrar u ocultar el gráfico */}
        <button onClick={() => setShowGraph(!showGraph)}>
          {showGraph ? 'Ocultar gráfico' : 'Ver gráfico de energía'}
        </button>
      </div>

      {showGraph && (
        <div className="graph-container">
          <Line data={chartData} />
        </div>
      )}
    </div>
  );
};

export default Monitor;
