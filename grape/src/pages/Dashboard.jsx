import SideBar from "../components/SideBar";
import {
  Users,
  BedDouble,
  Stethoscope,
  Activity
} from "lucide-react";
import { useState } from "react";
import Calendar from 'react-calendar';




function Dashboard() {
     const [value, onChange] = useState(new Date());
  return (
    <div className="flex bg-[#f4f4ff] min-h-screen">

  
      <SideBar />

    
      <div className="flex-1 p-8 space-y-8">

    
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-700">
            Hospital Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <input
              placeholder="Search..."
              className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-300 outline-none"
            />
            <div className="h-10 w-10 rounded-full bg-purple-500 text-white flex items-center justify-center">
              A
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <SummaryCard
            icon={<Users size={22} />}
            title="Out Patients"
            value="1,240"
            growth="+12%"
          />

          <SummaryCard
            icon={<BedDouble size={22} />}
            title="In Patients"
            value="320"
            growth="+5%"
          />

          <SummaryCard
            icon={<Stethoscope size={22} />}
            title="Surgeries"
            value="85"
            growth="+8%"
          />

          <SummaryCard
            icon={<Activity size={22} />}
            title="Emergency Cases"
            value="27"
            growth="-2%"
          />

        </div>

 
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

   
          <div className="bg-white rounded-2xl shadow-md p-6 xl:col-span-2">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              Patient Overview
            </h2>

            <div className="h-64 bg-gradient-to-r from-purple-100 to-purple-50 rounded-xl flex items-center justify-center text-gray-400">
              Chart Placeholder
            </div>
          </div>

    
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              On Duty Doctors
            </h2>

            <DoctorCard name="Dr. Meera Nair" dept="Cardiology" />
            <DoctorCard name="Dr. Rahul Menon" dept="Orthopedics" />
            <DoctorCard name="Dr. Sneha Thomas" dept="Neurology" />
          </div>

        </div>

     
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

         
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              calender
            </h2>

            <div className="h-48 bg-purple-100 rounded p-5 flex items-center justify-center text-black">
               <Calendar onChange={onChange} value={value} />
            </div>
          </div>

         
          <div className="bg-white rounded-2xl shadow-md p-6 xl:col-span-2">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              Tasks & Meetings
            </h2>

            <TaskItem task="Surgery Review Meeting" time="10:30 AM" />
            <TaskItem task="Inventory Check" time="1:00 PM" />
            <TaskItem task="Emergency Drill" time="4:30 PM" />
          </div>

        </div>

      </div>
    </div>
  );
}

function SummaryCard({ icon, title, value, growth }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h3 className="text-2xl font-semibold text-gray-700 mt-1">
          {value}
        </h3>
        <p className="text-sm text-green-500 mt-1">{growth}</p>
      </div>

      <div className="h-12 w-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
        {icon}
      </div>
    </div>
  );
}

function DoctorCard({ name, dept }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <p className="text-gray-700 font-medium">{name}</p>
        <p className="text-sm text-gray-500">{dept}</p>
      </div>
      <span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full">
        On Duty
      </span>
    </div>
  );
}

function TaskItem({ task, time }) {
  return (
    <div className="flex justify-between items-center mb-3 p-3 bg-purple-50 rounded-lg">
      <p className="text-gray-700 text-sm">{task}</p>
      <span className="text-xs text-purple-600">{time}</span>
    </div>
  );
}

export default Dashboard;