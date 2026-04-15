import { Search, MoreHorizontal } from 'lucide-react';
import { Patient } from '../types';

interface SidebarProps {
  patients: Patient[];
  selectedPatient: Patient | null;
}

export default function Sidebar({ patients, selectedPatient }: SidebarProps) {
  return (
    <aside className="bg-white rounded-[16px] p-5 flex flex-col h-[calc(100vh-120px)] overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[20px] font-[800] text-[#07263E]">Patients</h2>
        <Search className="w-5 h-5 text-[#07263E] cursor-pointer" />
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-3">
        {patients.map((patient, index) => {
          const isSelected = selectedPatient?.name === patient.name;
          return (
            <div 
              key={index}
              className={`flex items-center justify-between p-3 rounded-[12px] cursor-pointer transition-colors ${
                isSelected ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
              }`}
            >
              <div className="flex items-center gap-3">
                <img 
                  src={patient.profile_picture} 
                  alt={patient.name} 
                  className="w-[44px] h-[44px] rounded-full object-cover bg-[#DDD] shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-[14px] font-[700] text-[#07263E]">{patient.name}</p>
                  <p className="text-[12px] text-[#707070]">{patient.gender}, {patient.age}</p>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-[#07263E]" />
            </div>
          );
        })}
      </div>
    </aside>
  );
}
