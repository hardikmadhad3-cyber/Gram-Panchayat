"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Calendar, MapPin, FileText } from 'lucide-react';

export default function AttendanceDashboard() {
  const [staffData, setStaffData] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Fetching from your actual Node.js + SQL Server backend
    fetch('http://localhost:5000/api/staff-attendance')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setStaffData(data);
        } else {
          console.error("Invalid API response:", data);
          setStaffData([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex bg-[#fdfbf7]">
      {/* Sidebar */}
      <div className="w-64 bg-[#800000] text-white shadow-2xl flex flex-col">
        <div className="p-6 text-xl font-bold text-yellow-400 border-b border-red-900 mb-4">સ્ટાફ ડેશબોર્ડ</div>
        <nav className="flex-1 space-y-2 px-4">
          <button className="w-full flex items-center gap-3 p-3 bg-red-900 border-l-4 border-yellow-400 rounded-r text-left font-bold shadow-inner">
            <Calendar className="w-5 h-5 text-yellow-400" /> દૈનિક હાજરી (Daily)
          </button>
        </nav>
        <div className="p-4">
          <button onClick={() => router.push('/')} className="flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300">
            <ArrowLeft className="w-4 h-4" /> મુખ્ય પૃષ્ઠ પર પાછા જાઓ
          </button>
        </div>
      </div>

      {/* Main Table Content */}
      <div className="flex-1 p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">કર્મચારી હાજરી રિપોર્ટ</h2>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 font-bold text-gray-700">કર્મચારી</th>
                <th className="p-4 font-bold text-gray-700">હોદ્દો</th>
                <th className="p-4 font-bold text-gray-700">સમય (In)</th>
                <th className="p-4 font-bold text-gray-700">લોકેશન સ્ટેટસ</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="4" className="p-8 text-center text-gray-500 font-bold">માહિતી લોડ થઈ રહી છે...</td></tr>
              ) : (
                staffData.map((staff, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4 flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${staff.StatusType === 'OnTime' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}`}>
                        {staff.EmployeeInitials}
                      </div>
                      <span className="font-bold text-gray-800">{staff.EmployeeName}</span>
                    </td>
                    <td className="p-4 text-gray-600">{staff.Designation}</td>
                    <td className="p-4 font-medium">{staff.TimeIn}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${staff.StatusType === 'OnTime' ? 'text-green-700 bg-green-100' : 'text-orange-700 bg-orange-100'}`}>
                        {staff.LocationStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}