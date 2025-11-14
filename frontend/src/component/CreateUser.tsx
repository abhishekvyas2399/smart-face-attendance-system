import React, { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import type { ReduxDispatchType, ReduxStoreType } from "../redux/store";
import { addUser } from "../redux/slice/usersDataSlice";

const CreateUser: React.FC = () => {
  const dispatch=useDispatch<ReduxDispatchType>();
  const authorization=useSelector((state:ReduxStoreType)=>state.organizationData.OrganizationInfo.token);
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [email, setEmail] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !rollNumber || !email) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/attendence/user",{name,rollNumber,email,userClass: studentClass},{headers:{authorization}});
      dispatch(addUser(res.data.user));
      alert("user created successfully! user ID: " + res.data.user.id);
      setName("");
      setRollNumber("");
      setEmail("");
      setStudentClass("");
    } catch (error) {
      console.error(error);
      alert("Failed to create student.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-2xl shadow-md w-full max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Create User</h2>

      <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} 
      className="w-full mb-3 p-2 rounded-lg border"/>

      <input type="text" placeholder="Roll Number" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} 
      className="w-full mb-3 p-2 rounded-lg border"/>

      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} 
      className="w-full mb-3 p-2 rounded-lg border"/>

      <input type="text" placeholder="Class" value={studentClass} onChange={(e) => setStudentClass(e.target.value)} 
      className="w-full mb-4 p-2 rounded-lg border" />

      <button onClick={handleSubmit} disabled={loading} className={`w-full py-2 text-white font-medium rounded-lg 
      transition ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}>
        {loading ? "Creating..." : "Create Student"}
      </button>
    </div>
  );
};

export default CreateUser;