import { Calendar, Phone, Shield, Download } from 'lucide-react';
import { Patient } from '../types';

interface RightSidebarProps {
  patient: Patient | null;
}

export default function RightSidebar({ patient }: RightSidebarProps) {
  if (!patient) return null;

  return (
    <aside className="flex flex-col gap-6">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center">
        <img 
          src={patient.profile_picture} 
          alt={patient.name} 
          className="w-48 h-48 rounded-full object-cover mb-4"
          referrerPolicy="no-referrer"
        />
        <h2 className="text-2xl font-bold text-slate-800 mb-8">{patient.name}</h2>

        <div className="w-full space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Date Of Birth</p>
              <p className="text-sm font-bold text-slate-800">{patient.date_of_birth}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              <span className="text-slate-700 font-bold">♀</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Gender</p>
              <p className="text-sm font-bold text-slate-800">{patient.gender}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Phone className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Contact Info.</p>
              <p className="text-sm font-bold text-slate-800">{patient.phone_number}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Phone className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Emergency Contacts</p>
              <p className="text-sm font-bold text-slate-800">{patient.emergency_contact}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              <Shield className="w-5 h-5 text-slate-700" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Insurance Provider</p>
              <p className="text-sm font-bold text-slate-800">{patient.insurance_type}</p>
            </div>
          </div>
        </div>

        <button className="w-full mt-8 bg-[#01F0D0] hover:bg-[#01d6b9] text-slate-800 font-bold py-3 rounded-full transition-colors">
          Show All Information
        </button>
      </div>

      {/* Lab Results */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Lab Results</h3>
        <div className="space-y-2 h-[200px] overflow-y-auto pr-2">
          {patient.lab_results.map((result, index) => (
            <div key={index} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
              <span className="text-sm text-slate-700">{result}</span>
              <Download className="w-5 h-5 text-slate-400" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
