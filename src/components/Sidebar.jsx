import {
  LayoutDashboard,
  Gamepad2,
  User,
  Trophy,
  Sparkles,
  LogOut
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard"
    },
    {
      name: "Games",
      icon: <Gamepad2 size={20} />,
      path: "/games"
    },
    {
      name: "Leaderboard",
      icon: <Trophy size={20} />,
      path: "/leaderboard"
    },
    {
      name: "Profile",
      icon: <User size={20} />,
      path: "/profile"
    }
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <Sparkles size={24} />
        </div>

        <div>
          <h2>SkillQuest</h2>
          <span>AI LEARNING</span>
        </div>
      </div>

      <div className="menu">
        <p className="menu-title">MAIN MENU</p>

        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className="nav-item"
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;