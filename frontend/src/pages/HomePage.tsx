import React, { useState } from "react";
import AtttendenceByFaceFrame from "../component/AtttendenceByFaceFrame";
import OrgAttendancePage from "../component/OrgAllUserAttendence";
import Header from "../component/Header";

const HomePage: React.FC = () => {
  const [activeModal, setActiveModal] = useState<"face" | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-[#fbdfca] via-[#f1a697] to-[#b95b45] p-6 text-gray-800 relative">

      {/* Header */}
      <Header/>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mb-8">
        <button
          onClick={() => setActiveModal("face")}
          className="bg-white text-[#b95b45] px-6 py-3 rounded-2xl font-semibold shadow-md hover:scale-105 transition-transform"
        >
          Take Attendence via face recognition
        </button>
      </div>

      {/* organization all student attendence */}
      <OrgAttendancePage/>


      {/* FOOTER */}
      <footer className="mt-10 text-white/80 text-sm">
        © {new Date().getFullYear()} FaceTrack — Smart Attendance
      </footer>

      {/* MODALS */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-2xl p-6 w-[90%] h-[90%] shadow-2xl">

            {activeModal === "face" && <AtttendenceByFaceFrame />}
            <button
              onClick={()=>setActiveModal(null)}
              className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default HomePage;