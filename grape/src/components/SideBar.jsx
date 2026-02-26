import React from "react";
import {
  LayoutDashboard,
  Users,
  BedDouble,
  Stethoscope,
  Calendar,
  FileText,
  Settings,
  LogOut
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function SideBar() {

    const navigate = useNavigate()
    const handleLogout = ()=>{
        sessionStorage.clear()
        navigate('/')
    }
  return (
    <aside className="h-screen w-64 bg-gradient-to-b from-[#7b68ee] to-[#6c47ff] text-white flex flex-col justify-between shadow-xl">

   
      <div>
      
        <div className="p-6 text-2xl font-semibold tracking-wide border-b border-white/20">
          Grapes HMS
        </div>

     
        <nav className="mt-6 px-4 space-y-2">

          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
          <NavItem icon={<Users size={18} />} label="Out Patients" />
          <NavItem icon={<BedDouble size={18} />} label="In Patients" />
          <NavItem icon={<Stethoscope size={18} />} label="Surgeries" />
          <NavItem icon={<Calendar size={18} />} label="Appointments" />
          <NavItem icon={<FileText size={18} />} label="Reports" />
          <NavItem icon={<Settings size={18} />} label="Settings" />

        </nav>
      </div>


      <div className="p-4 border-t border-white/20">

        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
            A
          </div>
          <div>
            <p className="text-sm font-medium">Admin</p>
            <p className="text-xs text-white/70">Hospital Manager</p>
          </div>
        </div>

        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition">
          <LogOut size={16} />
          Logout
        </button>

      </div>

    </aside>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all
      ${active
        ? "bg-white text-[#6c47ff] font-medium shadow"
        : "hover:bg-white/10 text-white/90"
      }`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </div>
  );
}

export default SideBar;