import { Calendar, CreditCard, Home, MessageCircle, Users, Settings, MoreVertical } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white rounded-[72px] mx-[18px] mt-[18px] px-8 py-0 h-[72px] flex items-center justify-between shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#07263E] rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-xl">T</span>
        </div>
        <span className="font-[800] text-[22px] text-[#07263E]">Tech.Care</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="flex items-center gap-2 text-[#07263E] opacity-60 hover:opacity-100 font-[600] text-[14px] transition-colors">
          <Home className="w-4 h-4" />
          Overview
        </a>
        <a href="#" className="flex items-center gap-2 bg-[#01F0D0] text-[#07263E] font-[600] text-[14px] px-4 py-2.5 rounded-[20px] transition-colors opacity-100">
          <Users className="w-4 h-4" />
          Patients
        </a>
        <a href="#" className="flex items-center gap-2 text-[#07263E] opacity-60 hover:opacity-100 font-[600] text-[14px] transition-colors">
          <Calendar className="w-4 h-4" />
          Schedule
        </a>
        <a href="#" className="flex items-center gap-2 text-[#07263E] opacity-60 hover:opacity-100 font-[600] text-[14px] transition-colors">
          <MessageCircle className="w-4 h-4" />
          Message
        </a>
        <a href="#" className="flex items-center gap-2 text-[#07263E] opacity-60 hover:opacity-100 font-[600] text-[14px] transition-colors">
          <CreditCard className="w-4 h-4" />
          Transactions
        </a>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 border-r border-[#EDEDED] pr-4">
          <img 
            src="https://fedskillstest.ct.digital/4.png" 
            alt="Dr. Jose Simmons" 
            className="w-9 h-9 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="hidden lg:block">
            <p className="text-[13px] font-[700] text-[#07263E]">Dr. Jose Simmons</p>
            <p className="text-[12px] text-[#707070]">General Practitioner</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#07263E]">
          <Settings className="w-5 h-5 cursor-pointer" />
          <MoreVertical className="w-5 h-5 cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}
