import { NavLink } from "react-router-dom";

const Navbar = () => {
    const linkBase =
        "px-3 py-1 rounded transition-all duration-200";

    const linkActive =
        "text-yellow-400 border border-yellow-400";

    const linkInactive =
        "hover:text-yellow-300 border border-transparent";

    return (
        <nav
            className="
        sticky top-0 z-50
        bg-gray-900 border-b border-yellow-400
        text-white px-6 py-4 flex justify-between
      "
        >
            <h1 className="text-yellow-400 font-bold">
                🎓 NELFUND AI | Nadi Solutions
            </h1>

            <div className="flex gap-4 text-sm">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `${linkBase} ${isActive ? linkActive : linkInactive}`
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/chat"
                    className={({ isActive }) =>
                        `${linkBase} ${isActive ? linkActive : linkInactive}`
                    }
                >
                    Chat
                </NavLink>

                <NavLink
                    to="/eligibility"
                    className={({ isActive }) =>
                        `${linkBase} ${isActive ? linkActive : linkInactive}`
                    }
                >
                    Eligibility
                </NavLink>

                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        `${linkBase} ${isActive ? linkActive : linkInactive}`
                    }
                >
                    About
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
