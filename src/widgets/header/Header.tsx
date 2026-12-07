
import { useState } from "react";
import { NavLink } from "react-router-dom";

export const Header = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Profile", path: "/profile" },
    { name: "Subscriptions", path: "/subscriptions" },
    { name: "Product", path: "/product-catalog" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6">
  <header className="relative container mx-auto mt-4 min-h-[75px] flex justify-between items-center px-4 sm:px-6 rounded-2xl bg-white/40 backdrop-blur-2xl border border-white/40 shadow-lg">

        <NavLink
          to="/"
          className="flex justify-center items-center w-11 h-11 sm:w-[50px] sm:h-[50px] bg-black text-white rounded-full font-bold hover:scale-105 transition"
        >
          N
        </NavLink>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-[#B6FF3B] text-black font-bold"
                    : "text-black/70 hover:text-black hover:bg-black/5"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/auth"
          className="hidden md:block bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#B6FF3B] hover:text-black transition-all duration-300"
        >
          Login
        </NavLink>

        <nav className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            className="text-2xl font-bold text-black"
          >
            {open ? "✕" : "☰"}
          </button>

          {open && (
            <div className="absolute right-0 top-[90px] w-[220px] bg-white/90 backdrop-blur-xl border border-white/60 shadow-xl rounded-2xl p-5 flex flex-col gap-4 z-50">

              {links.map((link) => (
                <NavLink
                  key={link.path}
                  onClick={() => setOpen(false)}
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-bold"
                      : "text-black/70 hover:text-black transition"
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <NavLink
                onClick={() => setOpen(false)}
                to="/auth"
                className="bg-black text-white text-center py-3 rounded-xl hover:bg-[#B6FF3B] hover:text-black transition"
              >
                Login
              </NavLink>

            </div>
          )}
        </nav>

      </header>
    </div>
  );
};
