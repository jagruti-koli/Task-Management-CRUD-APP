import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          Task Manager
        </NavLink>

        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink
                to="/taskform"
                className="nav-link"
              >
                Task Form
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/tasktable"
                className="nav-link"
              >
                Task Table
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
