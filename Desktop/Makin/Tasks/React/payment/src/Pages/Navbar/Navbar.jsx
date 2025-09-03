import React from "react";
import { NavLink } from "react-router";

function Navbar() {
  const style = ({ isActive }) =>
    ` rounded-xl transition-all   ${
      isActive ? "bg-blue-600 text-blue-100 transition-all duration-[500ms] shadow-2xl px-3 py-3 text-[22px] " : " text-blue-600 bg-blue-100 px-3 py-3"
    }`;

  return (
    <ul className="flex items-center gap-5 justify-center   rounded-xl p-5  ">
      <NavLink to="/history" className={style}>
        تاریخچه
      </NavLink>
      <NavLink to="/transferMoney" className={style}>
        کارت به کارت
      </NavLink>
      <NavLink to="/" className={style}>
        اضافه کردن کارت
      </NavLink>
    </ul>
  );
}

export default Navbar;
