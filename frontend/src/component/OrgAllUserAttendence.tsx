import React from "react";
import { useSelector } from "react-redux";
import type { ReduxStoreType } from "../redux/store";

type UserType = {
  id: number;
  name: string;
  rollNumber: string;
  totalDays: number;
  present: number;
  absent: number;
  percentPresent: number;
};

const OrgAttendancePage: React.FC = () => {
  const users = useSelector( (state: ReduxStoreType) => state.userAttendence.data || []) as UserType[];

  return (
    <div className="m-5 p-8 rounded-2xl w-full min-h-screen bg-gradient-to-br from-[#fbdfca] via-[#f1a697] to-[#b95b45] text-gray-800 ">
      <h1 className="text-3xl font-semibold mb-6 tracking-wide">
        Organization Attendance Overview
      </h1>

      {/* Table Container */}
      <div className="w-full overflow-x-auto  rounded-xl shadow-lg border ">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-4 text-left text-sm font-medium ">#</th>
              <th className="p-4 text-left text-sm font-medium ">Name</th>
              <th className="p-4 text-left text-sm font-medium ">Roll Number</th>
              <th className="p-4 text-left text-sm font-medium ">Total Days</th>
              <th className="p-4 text-left text-sm font-medium ">Present</th>
              <th className="p-4 text-left text-sm font-medium ">Absent</th>
              <th className="p-4 text-left text-sm font-medium ">Attendance %</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="p-6 text-center text-gray-400 text-lg"
                >
                  No attendance data available…
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr
                  key={user.id}
                  className="border-b transition-all"
                >
                  <td className="p-4 text-sm ">{index + 1}</td>
                  <td className="p-4 text-sm font-medium ">{user.name}</td>
                  <td className="p-4 text-sm ">{user.rollNumber}</td>
                  <td className="p-4 text-sm ">{user.totalDays}</td>
                  <td className="p-4 text-sm text-green-400 font-semibold">{user.present}</td>
                  <td className="p-4 text-sm text-red-400 font-semibold">{user.absent}</td>
                  <td className="p-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.percentPresent >= 75
                          ? "bg-green-500/20 text-green-300"
                          : user.percentPresent >= 50
                          ? "bg-yellow-500/20 text-yellow-300"
                          : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      {user.percentPresent}%
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrgAttendancePage;