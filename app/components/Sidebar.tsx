interface SidebarProps {
  quote: String;
  author: String;
}
// Sidebar.tsx
export default function Sidebar({ quote, author }: SidebarProps) {
  return (
    <aside className="w-64 bg-white/40 backdrop-blur-md border-r border-white/20 p-5 flex flex-col">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">Aura Planner</h1>
      <nav className="flex-1">
        <ul className="space-y-2">
          <li className="p-3 bg-white/50 rounded-xl shadow-sm cursor-pointer">
            📅 Calendar
          </li>
          <li className="p-3 hover:bg-white/30 rounded-xl cursor-pointer transition">
            ✨ AI Insights
          </li>
        </ul>
      </nav>

      <div className="relative p-[1px] rounded-3xl bg-gradient-to-tr from-purple-200 via-blue-200 to-pink-200 shadow-lg shadow-indigo-100/50">
        <div className="bg-white/80 backdrop-blur-xl rounded-[23px] p-5">
          <p className="text-sm font-bold text-slate-800 leading-relaxed italic">
            "{quote}"
          </p>
          <p className="text-xs text-slate-500 mt-3 font-semibold">
            — {author}
          </p>
          <p className="text-[10px] text-slate-400 mt-1">
            매일 새로운 명언과 함께 하루를 시작해보세요.
          </p>
        </div>
      </div>
    </aside>
  );
}
