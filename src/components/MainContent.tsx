import { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Patient } from '../types';
import { Heart, Thermometer, Wind } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface MainContentProps {
  patient: Patient | null;
}

export default function MainContent({ patient }: MainContentProps) {
  if (!patient) return null;

  const chartData = useMemo(() => {
    // Get last 6 months of data and reverse to show chronological order
    const data = [...patient.diagnosis_history].slice(0, 6).reverse();
    
    return {
      labels: data.map(d => `${d.month.substring(0, 3)}, ${d.year}`),
      datasets: [
        {
          label: 'Systolic',
          data: data.map(d => d.blood_pressure.systolic.value),
          borderColor: '#E66FD2',
          backgroundColor: '#E66FD2',
          pointBackgroundColor: '#E66FD2',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
          tension: 0.4,
        },
        {
          label: 'Diastolic',
          data: data.map(d => d.blood_pressure.diastolic.value),
          borderColor: '#8C6FE6',
          backgroundColor: '#8C6FE6',
          pointBackgroundColor: '#8C6FE6',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
          tension: 0.4,
        }
      ]
    };
  }, [patient]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        min: 60,
        max: 180,
        ticks: {
          stepSize: 20,
          color: '#07263E',
          font: {
            size: 12
          }
        },
        grid: {
          color: '#DDD',
        },
        border: {
          display: false,
        }
      },
      x: {
        ticks: {
          color: '#07263E',
          font: {
            size: 12
          }
        },
        grid: {
          display: false,
        },
        border: {
          display: false,
        }
      }
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false,
    },
  };

  const latestDiagnosis = patient.diagnosis_history[0];

  return (
    <div className="flex flex-col gap-5">
      {/* Diagnosis History */}
      <div className="bg-white rounded-[16px] p-5">
        <h2 className="text-[24px] font-[800] text-[#07263E] mb-5">Diagnosis History</h2>
        
        <div className="bg-[#F4F0FE] rounded-[16px] p-5 mb-5 flex flex-col lg:flex-row gap-5">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[18px] font-[700] text-[#07263E]">Blood Pressure</h3>
              <span className="text-[14px] text-[#07263E] flex items-center gap-2 cursor-pointer">
                Last 6 months <span className="text-[10px]">▼</span>
              </span>
            </div>
            <div className="h-[200px] w-full">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
          
          <div className="w-full lg:w-[180px] flex flex-col gap-3">
            <div className="border-b border-[rgba(0,0,0,0.05)] pb-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-[14px] h-[14px] rounded-full bg-[#E66FD2] inline-block"></div>
                <span className="text-[12px] font-[700] text-[#07263E]">Systolic</span>
              </div>
              <p className="text-[22px] font-[800] text-[#07263E] my-1">{latestDiagnosis.blood_pressure.systolic.value}</p>
              <p className="text-[12px] text-[#07263E]">▲ {latestDiagnosis.blood_pressure.systolic.levels}</p>
            </div>
            
            <div className="pb-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-[14px] h-[14px] rounded-full bg-[#8C6FE6] inline-block"></div>
                <span className="text-[12px] font-[700] text-[#07263E]">Diastolic</span>
              </div>
              <p className="text-[22px] font-[800] text-[#07263E] my-1">{latestDiagnosis.blood_pressure.diastolic.value}</p>
              <p className="text-[12px] text-[#07263E]">▼ {latestDiagnosis.blood_pressure.diastolic.levels}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#E0F3FA] rounded-[12px] p-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3">
              <Wind className="w-6 h-6 text-[#00AEEF]" />
            </div>
            <p className="text-[14px] text-[#07263E] font-[600]">Respiratory Rate</p>
            <p className="text-[24px] font-[800] text-[#07263E] my-1">{latestDiagnosis.respiratory_rate.value} bpm</p>
            <p className="text-[13px] text-[#07263E]">{latestDiagnosis.respiratory_rate.levels}</p>
          </div>
          
          <div className="bg-[#FFEFE3] rounded-[12px] p-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3">
              <Thermometer className="w-6 h-6 text-[#FF6B6B]" />
            </div>
            <p className="text-[14px] text-[#07263E] font-[600]">Temperature</p>
            <p className="text-[24px] font-[800] text-[#07263E] my-1">{latestDiagnosis.temperature.value}°F</p>
            <p className="text-[13px] text-[#07263E]">{latestDiagnosis.temperature.levels}</p>
          </div>
          
          <div className="bg-[#FFE6E9] rounded-[12px] p-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3">
              <Heart className="w-6 h-6 text-[#E66FD2]" />
            </div>
            <p className="text-[14px] text-[#07263E] font-[600]">Heart Rate</p>
            <p className="text-[24px] font-[800] text-[#07263E] my-1">{latestDiagnosis.heart_rate.value} bpm</p>
            <p className="text-[13px] text-[#07263E]">▼ {latestDiagnosis.heart_rate.levels}</p>
          </div>
        </div>
      </div>

      {/* Diagnostic List */}
      <div className="bg-white rounded-[16px] p-5">
        <h2 className="text-[24px] font-[800] text-[#07263E] mb-4">Diagnostic List</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14px]">
            <thead>
              <tr>
                <th className="py-3 px-4 bg-[#F6F7F8] font-[700] text-[#07263E] rounded-l-[24px]">Problem/Diagnosis</th>
                <th className="py-3 px-4 bg-[#F6F7F8] font-[700] text-[#07263E]">Description</th>
                <th className="py-3 px-4 bg-[#F6F7F8] font-[700] text-[#07263E] rounded-r-[24px]">Status</th>
              </tr>
            </thead>
            <tbody>
              {patient.diagnostic_list.map((diagnostic, index) => (
                <tr key={index} className="border-b border-[#EDEDED] last:border-0 hover:bg-[#F6F7F8] transition-colors">
                  <td className="py-4 px-4 text-[#07263E]">{diagnostic.name}</td>
                  <td className="py-4 px-4 text-[#07263E]">{diagnostic.description}</td>
                  <td className="py-4 px-4 text-[#07263E]">{diagnostic.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
