import type { ReduxStoreType } from "../redux/store";
import type { userType } from "../redux/slice/usersDataSlice";
import { useSelector } from "react-redux";
import UploadImgForFaceRecognition from "../component/UploadImgForFaceRecognition";
import CreateUser from "../component/CreateUser";
import { useState } from "react";
import Header from "../component/header";

const UserAddEdit=()=>{
    const [activeModal, setActiveModal] = useState< "uploadImg" | "addUser" | null>(null);
    const userList= useSelector((state: ReduxStoreType) => state.usersData.usersInfo || []) as userType[];
    const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const closeModal = () => {
    setActiveModal(null);
    setSelectedUserId(null);
  };

  const openUploadModal = (userId: string) => {
    setSelectedUserId(userId);
    setActiveModal("uploadImg");
  };

    return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-[#fbdfca] via-[#f1a697] to-[#b95b45] p-6 text-gray-800 relative">

      {/* header */}
      <Header/>

      <div className="flex flex-wrap gap-4 my-8">
        <button
          onClick={() => setActiveModal("addUser")}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-md hover:scale-105 transition-transform"
        >
          Add User
        </button>
      </div>

        {/* USERS LIST TABLE */}
        <section className="w-full max-w-6xl bg-white/40 backdrop-blur-md p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-white">Registered Users</h2>

            <div className="overflow-x-auto">
            <table className="w-full text-left bg-white rounded-xl overflow-hidden">
                <thead className="bg-[#b95b45] text-white">
                <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Roll No</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Class</th>
                    <th className="px-4 py-3">Embedding</th>
                    <th className="px-4 py-3 text-center">Action</th>
                </tr>
                </thead>
                <tbody>
                {userList.map((u) => (
                    <tr key={u.id} className="border-b last:border-none">
                    <td className="px-4 py-3">{u.id}</td>
                    <td className="px-4 py-3">{u.name}</td>
                    <td className="px-4 py-3">{u.rollNumber}</td>
                    <td className="px-4 py-3">{u.email}</td>
                    <td className="px-4 py-3">{String(u.userClass)}</td>
                    <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        u.embeddingCreated ? "bg-green-200 text-green-700" : "bg-red-200 text-red-700"
                        }`}>
                        {u.embeddingCreated ? "Created" : "Not Created"}
                        </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                        <button
                        onClick={() => openUploadModal(String(u.id))}
                        className="bg-[#b95b45] text-white px-4 py-2 rounded-lg shadow hover:bg-[#a3493a] transition"
                        >
                        Upload Images
                        </button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </section>

      {/* MODALS */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-2xl p-6 w-[90%] max-w-lg shadow-2xl">

            {activeModal === "addUser" && <CreateUser />}
            {activeModal === "uploadImg" && selectedUserId && (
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
}

export default UserAddEdit;
