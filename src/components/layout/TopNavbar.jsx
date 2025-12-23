import { Link } from "react-router-dom";
import { useState } from "react";
import { navbarMenus } from "../../config/navbarConfig";

export default function TopNavbar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <div className="w-full">
      {/* ================= TOP HEADER ================= */}
      <div className="bg-white flex justify-between items-center px-6 py-3 border-b">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="w-10 h-10 bg-teal-700 text-white flex items-center justify-center rounded-full font-bold">
            A
          </div>

          <div>
            <h1 className="font-bold text-lg text-gray-800">ARRAYLOGIC</h1>
            <p className="text-xs text-gray-500">CRM Dashboard</p>
          </div>
        </div>

        {/* User icon */}
        <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-xl">
          👤
        </div>
      </div>

      {/* ================= MAIN NAVBAR ================= */}
      <div className="bg-[#27314B] text-white px-6 py-3 flex items-center gap-6">
        {navbarMenus.map((menu, index) => {
          const Icon = menu.icon; // Get the icon component reference

          return menu.dropdown ? (
            <div key={index} className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === index ? null : index)}
                className="flex items-center gap-1 hover:text-yellow-300"
              >
                <Icon className="inline-block text-lg" /> {menu.label} ▾
              </button>

              {openMenu === index && (
                <div className="absolute top-full left-0 mt-2 bg-white text-black rounded shadow w-48 z-50">
                  {menu.dropdown.map((sub, i) => (
                    <Link
                      key={i}
                      to={sub.path}
                      onClick={() => setOpenMenu(null)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={index}
              to={menu.path}
              className="flex items-center gap-1 hover:text-yellow-300"
            >
              <Icon className="inline-block text-lg" /> {menu.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
