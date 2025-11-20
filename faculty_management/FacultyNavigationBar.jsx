import React from 'react';

import { NavLink } from 'react-router-dom';
import './Navbarr.css'; // optional styling

const Navbarr = () => {
  return (
    <nav className="navbar">
      <NavLink to="/facregister"> FacultyReagestrion</NavLink>
      <NavLink to="/facprofile"> FacultyProfile</NavLink>
      <NavLink to="/facupdate"> FaculityUpdate</NavLink>
      <NavLink to="/faclist"> FacultList</NavLink>
    </nav>
  );
};

export default Navbarr;