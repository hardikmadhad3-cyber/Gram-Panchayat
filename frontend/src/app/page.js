"use client";
import { useRouter } from 'next/navigation';
import { 
  Landmark, Megaphone, LayoutGrid, TrendingUp, Zap, BookOpen, 
  Home, Building, UserCheck, FileDown, LineChart, Droplet, 
  Users, ShoppingBag, Plug, Bus, ShieldCheck, HeartPulse, 
  GraduationCap, Baby, Scroll
} from 'lucide-react';

export default function HomeDashboard() {
  const router = useRouter();

  const serviceCategories = [
    {
      title: "વહીવટ (Admin)",
      headerIcon: <LayoutGrid className="text-blue-600 w-6 h-6" />,
      items: [
        { name: "ગ્રામ પંચાયત વિગત", icon: <Home className="w-4 h-4 text-gray-500" />, action: () => {} },
        // This line links to your new Next.js route
        { name: "સ્ટાફ હાજરી (GPS)", icon: <UserCheck className="w-4 h-4 text-gray-500" />, action: () => router.push('/attendance') },
        { name: "ફોર્મ ડાઉનલોડ સેન્ટર", icon: <FileDown className="w-4 h-4 text-gray-500" />, action: () => {} },
      ]
    },
    // ... Add the rest of the categories (રોજગાર, પાયાની સુવિધાઓ, શિક્ષણ) exactly as you had them in the previous code
  ];

  return (
    <div className="min-h-screen bg-[#fdfbf7]">
      <nav className="bg-[#800000] text-white p-4 flex justify-between items-center shadow-xl">
        <div className="flex items-center gap-3">
          <Landmark className="text-yellow-400 w-8 h-8" />
          <span className="text-xl font-bold tracking-wider">ગઢડા ગ્રામ પંચાયત (અમરેલી)</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm items-center">
          <button className="bg-yellow-500 hover:bg-yellow-400 px-4 py-1.5 rounded text-red-900 font-bold transition-colors">Admin Login</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[400px] bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590059441113-d0966a6a4392?q=80&w=2000')" }}>
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center p-4">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">સ્માર્ટ ગામ, સ્માર્ટ વહીવટ</h1>
            <p className="text-xl text-yellow-300 italic drop-shadow-md">PanchayatSuvidha.com - ડિજિટલ ઇન્ડિયાની એક પહેલ</p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCategories.map((category, index) => (
            <div key={index} className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-100">
              <div className="flex items-center gap-3 p-4 bg-gray-50 border-b border-gray-100">
                {category.headerIcon}
                <h4 className="font-bold text-gray-800 text-sm">{category.title}</h4>
              </div>
              <ul className="flex flex-col">
                {category.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <button onClick={item.action} className="w-full flex items-center gap-3 p-3.5 text-sm text-gray-600 hover:bg-red-50 hover:text-[#800000] border-b text-left">
                      {item.icon}
                      <span className="font-medium">{item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}