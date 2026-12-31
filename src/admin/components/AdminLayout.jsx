import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const links = [
    { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Enquiries", path: "/admin/enquiries", icon: MessageSquare },
    { label: "Quotations", path: "/admin/quotations", icon: FileText },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminUsername");
    navigate("/admin", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f4] flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#292522] text-white flex flex-col transform transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 border-b border-white/10 flex justify-between items-center">
          <img
            src="/digitizecore-og.png"
            alt="DigitizeCore"
            className="h-12 w-auto max-w-[175px] object-contain"
          />

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {links.map(({ label, path, icon: Icon }) => {
            const active = location.pathname === path;

            return (
              <button
                key={path}
                onClick={() => {
                  navigate(path);
                  setSidebarOpen(false);
                }}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 w-full text-left transition ${
                  active
                    ? "bg-[#b94725] text-white"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                <span className="font-medium">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="lg:hidden bg-white border-b border-gray-200 px-5 py-4">
          <button
  onClick={() => setSidebarOpen(true)}
  className="flex items-center justify-center text-[#292522]"
  aria-label="Open navigation"
>
  <Menu size={26} />
</button>
        </div>

        {children}
      </main>
    </div>
  );
}
