import axios from "axios";
import React, { useEffect, useState } from "react";

type AttendanceRecord = {
  id: string;
  userId: string;
  date: string; // ISO
  status: "PRESENT" | "ABSENT";
  confidence?: number | null;
};

type Summary = {
  totalDays: number;
  present: number;
  absent: number;
  percentPresent: number;
};

const formatDateInput = (d: Date) => d.toISOString().slice(0, 10);

const PublicAttendancePage: React.FC = () => {
  const [userId, setuserId] = useState<string>("");
  const [start, setStart] = useState<string>(formatDateInput(new Date(Date.now() - 30 * 24 * 3600 * 1000))); // 30 days ago
  const [end, setEnd] = useState<string>(formatDateInput(new Date()));
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchAttendance = async () => {
    if (!userId) {
      setError("Enter your user ID");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const q = new URLSearchParams({ start, end }).toString();
      const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/attendence/${encodeURIComponent(userId)}?${q}`);
      const data = res.data;
      setRecords(data.records ?? []);
      setSummary(data.summary ?? null);
    } catch (e: any) {
      setError(e.message || "Failed to fetch");
      setRecords([]);
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  // Optional: auto fetch if userId provided via URL param
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get("userId");
    if (id) {
      setuserId(id);
      // fetch attendance automatically
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      (async () => {
        await fetchAttendance();
      })();
    }
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-[#fbdfca] via-[#f1a697] to-[#b95b45]">
      <div className="max-w-4xl mx-auto bg-white/30 backdrop-blur-md  rounded-2xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-4">user Attendance</h1>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-4">
          <input
            className="col-span-2 p-2 rounded border"
            placeholder="user ID"
            value={userId}
            onChange={(e) => setuserId(e.target.value)}
          />
          <input type="date" className="p-2 rounded border" value={start} onChange={(e) => setStart(e.target.value)} />
          <input type="date" className="p-2 rounded border" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>

        <div className="flex gap-3 mb-4">
          <button
            onClick={fetchAttendance}
            className="bg-[#b95b45] text-white px-4 py-2 rounded-lg shadow hover:opacity-90"
            disabled={loading}
          >
            {loading ? "Loading..." : "Get Attendance"}
          </button>
        </div>

        {error && <div className="text-red-600 mb-4">{error}</div>}

        {summary && (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4">
            <div className="bg-white/60 p-3 rounded shadow text-center">
              <div className="text-sm text-gray-500">Total Days</div>
              <div className="text-2xl font-semibold">{summary.totalDays}</div>
            </div>
            <div className="bg-white/60 p-3 rounded shadow text-center">
              <div className="text-sm text-gray-500">Present</div>
              <div className="text-2xl font-semibold text-blue-700">{summary.present}</div>
            </div>
            <div className="bg-white/60 p-3 rounded shadow text-center">
              <div className="text-sm text-gray-500">Absent</div>
              <div className="text-2xl font-semibold text-red-600">{summary.absent}</div>
            </div>
            <div className="bg-white/60 p-3 rounded shadow text-center">
              <div className="text-sm text-gray-500">Present %</div>
              <div className="text-2xl font-semibold text-green-600">{Math.round(summary.percentPresent)}%</div>
            </div>
          </div>
        )}

        <div className="bg-white/60 rounded shadow p-3">
          <h3 className="font-medium mb-2">Records</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th className="p-2">Date</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {records.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-2 text-center text-gray-500">No records</td>
                  </tr>
                )}
                {records.map((r) => (
                  <tr key={r.id} className="border-t">
                    <td className="p-2">{new Date(r.date).toLocaleString()}</td>
                    <td className="p-2">{r.status}</td>
                    <td className="p-2">{r.confidence ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PublicAttendancePage;