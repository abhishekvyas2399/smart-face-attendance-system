import React, { useState } from "react";
import AtttendenceByFaceFrame from "../component/AtttendenceByFaceFrame";
import UploadImgForFaceRecognition from "../component/UploadImgForFaceRecognition";
import CreateUser from "../component/CreateUser";
import OrgAttendancePage from "../component/OrgAllUserAttendence";
import OrgAllUserDataEdit from "../component/orgAllUserDataEdit";

const HomePage: React.FC = () => {
  const [activeModal, setActiveModal] = useState<"face" | "upload" | "user" | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);


  const closeModal = () => {
    setActiveModal(null);
    setSelectedUserId(null);
  };

  const openUploadModal = (userId: string) => {
    setSelectedUserId(userId);
    setActiveModal("upload");
  };

  const handleLogout = () => {
    localStorage.removeItem("authorization");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-[#fbdfca] via-[#f1a697] to-[#b95b45] p-6 text-gray-800 relative">

      {/* Header */}
      <header className="w-full flex justify-between items-center max-w-6xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow-lg">
           Face Attendance System
        </h1>
        <button
          onClick={handleLogout}
          className="bg-white/20 hover:bg-white/30 text-white font-medium px-5 py-2 rounded-xl backdrop-blur-md transition"
        >
          Logout
        </button>
      </header>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mb-8">
        <button
          onClick={() => setActiveModal("face")}
          className="bg-white text-[#b95b45] px-6 py-3 rounded-2xl font-semibold shadow-md hover:scale-105 transition-transform"
        >
          Mark Attendance by Face
        </button>
      </div>

      {/* organization all student attendence */}
      <OrgAttendancePage/>

      <div className="flex flex-wrap gap-4 mb-8">
        <button
          onClick={() => setActiveModal("user")}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-md hover:scale-105 transition-transform"
        >
          Add User
        </button>
      </div>

      {/* add user embeddings */}
      <OrgAllUserDataEdit openUploadModal={openUploadModal}/>

      {/* FOOTER */}
      <footer className="mt-10 text-white/80 text-sm">
        © {new Date().getFullYear()} FaceTrack — Smart Attendance
      </footer>

      {/* MODALS */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-2xl p-6 w-[90%] max-w-lg shadow-2xl">

            {activeModal === "face" && <AtttendenceByFaceFrame />}
            {activeModal === "user" && <CreateUser />}
            {activeModal === "upload" && selectedUserId && (
              <UploadImgForFaceRecognition userId={selectedUserId} />
            )}

            <button
              onClick={closeModal}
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