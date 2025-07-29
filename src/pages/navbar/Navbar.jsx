import React from "react";
import { Link } from "react-router-dom";
import Style from "./Navbar.module.css";
export default function Navbar() {
  return (
    <>
    <NavLink />
    </>
  );
}

function NavLink() {
  const basic_path = [
    {'url':'/Basic','title':'50音表格'},
    {'url':'/Game','title':'測驗小遊戲'},
    // {'url':'/records','title':'熟悉評估'},
    // {'url':'/Login','title':'使用者登入'}
  ]

  let links = basic_path.map(val => (
    <li key={val.url}>
      <Link to={val.url}>{val.title}</Link>
    </li>
  ));
  
  return (
    <nav className={Style.nav_bar}><ul className={Style.nav_menu}>{links}</ul></nav>
  );
}
