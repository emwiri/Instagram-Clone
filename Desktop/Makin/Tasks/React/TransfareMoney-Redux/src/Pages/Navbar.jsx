import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const navItemClass = ({ isActive }) =>
    `px-4 py-2 rounded-xl transition-all   ${
      isActive ? 'bg-black text-white' : 'bg-amber-500 text-black'
    }`;

  return (
    <ul className='flex items-center justify-center gap-8 mt-2  py-2 pb-5 mb-8'>
      <li>
        <NavLink to="/history" className={navItemClass}>
          History
        </NavLink>
      </li>
      <li>
        <NavLink to="/balance" className={navItemClass}>
          Balance Wallet
        </NavLink>
      </li>
      <li>
        <NavLink to="/" className={navItemClass}>
          Sign In
        </NavLink>
      </li>
    </ul>
  );
}
