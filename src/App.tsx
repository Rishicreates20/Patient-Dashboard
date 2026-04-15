import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import RightSidebar from './components/RightSidebar';
import { Patient } from './types';

export default function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
          headers: {
            'Authorization': 'Basic ' + btoa('coalition:skills-test')
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch patient data');
        }
        
        const data: Patient[] = await response.json();
        setPatients(data);
        
        // Find Jessica Taylor
        const jessica = data.find(p => p.name === 'Jessica Taylor');
        if (jessica) {
          setSelectedPatient(jessica);
        } else if (data.length > 0) {
          setSelectedPatient(data[0]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F6F7F8] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01F0D0]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F6F7F8] flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
          <p className="text-red-500 font-bold mb-2">Error</p>
          <p className="text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F8] font-sans text-[#07263E]">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto p-4 grid grid-cols-1 lg:grid-cols-[260px_1fr_280px] gap-5 mt-4">
        <div className="hidden lg:block">
          <Sidebar patients={patients} selectedPatient={selectedPatient} />
        </div>
        
        <div>
          <MainContent patient={selectedPatient} />
        </div>
        
        <div>
          <RightSidebar patient={selectedPatient} />
        </div>
      </main>
    </div>
  );
}
