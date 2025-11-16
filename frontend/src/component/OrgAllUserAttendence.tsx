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
    <div className="w-full max-w-6xl bg-white/40 backdrop-blur-md p-6 rounded-2xl shadow-lg z-40">
      <h1 className="text-2xl font-semibold mb-4 text-white">
        Organization Attendance Overview
      </h1>

      {/* Table Container */}
      <div className="overflow-x-auto ">
        <table className="w-full text-left bg-white rounded-xl overflow-hidden">
          <thead className="bg-[#b95b45] text-white">
            <tr>
              <th className="px-4 py-3 text-center">#</th>
              <th className="px-4 py-3 text-center">Name</th>
              <th className="px-4 py-3 text-center">Roll Number</th>
              <th className="px-4 py-3 text-center">Total Days</th>
              <th className="px-4 py-3 text-center">Present</th>
              <th className="px-4 py-3 text-center">Absent</th>
              <th className="px-4 py-3 text-center">Attendance %</th>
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
                  <td className="px-4 py-3 text-center">{index + 1}</td>
                  <td className="px-4 py-3 text-center">{user.name}</td>
                  <td className="px-4 py-3 text-center">{user.rollNumber}</td>
                  <td className="px-4 py-3 text-center">{user.totalDays}</td>
                  <td className="px-4 py-3 text-center">{user.present}</td>
                  <td className="px-4 py-3 text-center">{user.absent}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold  ${
                        user.percentPresent >= 75
                          ? "bg-green-200 text-green-700"
                          : user.percentPresent >= 50
                          ? "bg-yellow-200 text-yellow-700"
                          : "bg-red-200 text-red-700"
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