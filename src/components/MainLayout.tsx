import { useState ,useEffect } from "react";
import { Outlet } from "react-router-dom";

import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  Users,
  User,
  Calendar,
  FileText,
  Settings,
  Bell,
  Vote ,
  MessageCircleQuestionMark 
} from "lucide-react";

type MenuItem = {
  title: string;
  icon: any;
  children?: MenuItem[];
};



const menuData: MenuItem[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  {
    title: "Clients",
    icon: Users,
    children: [
      { title: "Client List", icon: Users },
      { title: "Add Client", icon: Users },
    ],
  },
  {
    title: "Employee",
    icon: User,
    children: [
      { title: "Employee List", icon: User },
      { title: "Attendance", icon: Calendar },
    ],
  },
  { title: "Billing", icon: FileText },
  { title: "Settings", icon: Settings },
];

export default function MainLayout() {
  const [dateTime, setDateTime] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [showUser, setShowUser] = useState(false);

  const toggleMenu = (title: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const formatted = now.toLocaleString("en-IN", {
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

      setDateTime(formatted);
    };
    updateTime(); // initial
    const interval = setInterval(updateTime, 1000); // update every minute
    
    return () => clearInterval(interval);
  }, []);

  const hour = new Date().getHours();
  const icon = hour >= 6 && hour < 18 ? "☀️" : "🌙";
  setCollapsed(true);

  return (
    <div className="flex flex-col h-screen">

      {/* ✅ HEADER (FULL WIDTH) */}
      <header className="h-[70px] bg-gradient-to-r from-[#f7faff] to-[#e8f0ff] border-b flex items-center justify-between px-4">
        <div className="flex items-center gap-5">
          <img
            src="/MPMLogo.png"
            alt="Measure PM"
            className="h-6 object-contain"
          />
        </div>
         
        <div className="flex items-center gap-[25px]">
          <MessageCircleQuestionMark  size={25} className="cursor-pointer" />
          <Vote  size={25} className="cursor-pointer" />
          <div className="relative cursor-pointer">
            <Bell size={25} />

            {/* Badge */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              2
            </span>
          </div>
          <div className="text-sm text-gray-700 hidden md:block">
            {dateTime} {icon}
          </div>
          <div className="h-6 w-px bg-gray-400 mx-2"></div>
          <div className="relative">
            <div
              className="w-8 h-8 bg-blue-900 text-white flex items-center justify-center rounded-full cursor-pointer"
              onClick={() => setShowUser(!showUser)}
            >
              PM
            </div>

            {showUser && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow border rounded">
                <div className="p-3 text-sm border-b">PM, Measure</div>
                <div className="p-3 hover:bg-gray-100 cursor-pointer text-sm">
                  Change Password
                </div>
                <div className="p-3 hover:bg-gray-100 cursor-pointer text-red-500 text-sm">
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ✅ BELOW HEADER */}
      <div className="flex flex-1">

        {/* SIDEBAR */}
        <aside
          className={`bg-[#073a69] text-white transition-all rounded-r-2xl ${
            collapsed ? "w-20" : "w-64"
          }`}
        >
          <div className="p-3 border-b border-blue-800">
            {!collapsed && <span className="font-bold">MENU</span>}
          </div>

          <div className="p-2 space-y-1">
            {menuData.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title}>
                  <div
                    className="flex items-center justify-between px-3 py-2 rounded hover:bg-blue-800 cursor-pointer"
                    onClick={() => item.children && toggleMenu(item.title)}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      {!collapsed && <span>{item.title}</span>}
                    </div>

                    {!collapsed && item.children &&
                      (openMenus[item.title] ? (
                        <ChevronDown size={16} />
                      ) : (
                        <ChevronRight size={16} />
                      ))}
                  </div>

                  {!collapsed &&
                    item.children &&
                    openMenus[item.title] && (
                      <div className="ml-6 space-y-1">
                        {item.children.map((child) => {
                          const ChildIcon = child.icon;

                          return (
                            <div
                              key={child.title}
                              className="flex items-center gap-3 px-3 py-2 text-sm rounded hover:bg-blue-800 cursor-pointer"
                            >
                              <ChildIcon size={16} />
                              <span>{child.title}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* CONTENT */}
        <main className="flex-1 p-4 overflow-auto bg-gray-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
}