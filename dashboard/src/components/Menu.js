import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { api, FRONTEND_URL, login } from "../api";

const Menu = ({ user }) => {
  const location = useLocation();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } finally {
      login();
    }
  };

  const initials = (user?.username || "U").slice(0, 2).toUpperCase();

  const menuClass = "menu";
  const activeMenuClass = "menu selected";
  const getMenuClass = (path) =>
    location.pathname === path ? activeMenuClass : menuClass;

  return (
    <div className="menu-container">
      <a href={FRONTEND_URL} title="Back to ApexTrade Home">
        <img src="logo.png" alt="ApexTrade logo" style={{ width: "50px" }} />
      </a>
      <div className="menus">
        <ul>
          <li>
            <a href={FRONTEND_URL} style={{ textDecoration: "none" }}>
              <p className={menuClass}>Home</p>
            </a>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/">
              <p className={getMenuClass("/")}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/orders">
              <p className={getMenuClass("/orders")}>Orders</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/holdings">
              <p className={getMenuClass("/holdings")}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/positions">
              <p className={getMenuClass("/positions")}>Positions</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/funds">
              <p className={getMenuClass("/funds")}>Funds</p>
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} to="/apps">
              <p className={getMenuClass("/apps")}>Apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile-wrapper">
          <div className="profile" onClick={handleProfileClick}>
            <div className="avatar">{initials}</div>
            <p className="username">{user?.username || "USER"}</p>
          </div>
          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <p className="profile-email">{user?.email}</p>
              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
