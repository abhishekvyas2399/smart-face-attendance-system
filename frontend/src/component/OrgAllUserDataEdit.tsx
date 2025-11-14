import type { ReduxStoreType } from "../redux/store";
import type { userType } from "../redux/slice/usersDataSlice";
import { useSelector } from "react-redux";

interface props{
    openUploadModal:(userId:string)=>void,
}

const OrgAllUserDataEdit=({openUploadModal}:props)=>{
    const userList= useSelector((state: ReduxStoreType) => state.usersData.usersInfo || []) as userType[];

    return (
    <>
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
    </>
    );
}

export default OrgAllUserDataEdit;
