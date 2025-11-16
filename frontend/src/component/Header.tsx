import type React from "react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { ReduxStoreType } from "../redux/store";

const Header:React.FC=()=>{
    const orgName=useSelector((state:ReduxStoreType)=>state.organizationData.OrganizationInfo.organization.name);
    const navigate=useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const toggleSidebar = () => setIsOpen(!isOpen);

    const handleLogout = () => {
        localStorage.removeItem("authorization");
        window.location.href = "/login";
    };
return (
    <>
      {/* HEADER */}
      <header className="w-full flex justify-between items-center max-w-6xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow-lg">
          🎓Face Attendance System
        </h1>

        {/* Sidebar Toggle Button */}
        <button
          onClick={toggleSidebar}
          className="bg-white/20 hover:bg-white/30 text-white font-medium px-4 py-2 rounded-xl backdrop-blur-md transition"
        >
          ☰
        </button>
      </header>

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white/10 backdrop-blur-xl shadow-xl
        transform ${isOpen ? "translate-x-0" : "translate-x-full"}
        transition-transform duration-300 p-6 flex flex-col z-50`}
      >
        {/* Close Button */}
        <button
          onClick={toggleSidebar}
          className="text-white text-2xl self-end mb-4"
        >
          ✖
        </button>

        {/* organization NAME */}
        <div className="text-white text-lg font-semibold mb-6 text-center">
        <div className="text-3xl mb-2">🏢</div>   {/* Emoji above */}
        <span className="font-bold">{orgName}</span>
        </div>

        {/* MENU BUTTONS */}
        <button className="mb-4 bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg transition"
         onClick={()=>{navigate('/');toggleSidebar()}}>Attendence</button>
        <button className="mb-4 bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg transition"
         onClick={()=>{navigate('/userAddEdit');toggleSidebar()}}>Add Users</button>

        <button onClick={handleLogout}  className="bg-red-500/80 hover:bg-red-600 text-white py-2 rounded-lg transition">
          Logout
        </button>
      </div>

      {/* BACKDROP */}
      {isOpen && (<div  onClick={toggleSidebar}  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-45"></div>)}
    </>
  );
}

export default Header;