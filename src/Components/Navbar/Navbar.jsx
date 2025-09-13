import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png"


export default function () {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 150) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return <>
  <header>
<nav className= {`fixed
   md:px-10 right-0 left-0  mx-auto   z-10 transition-all duration-300 ${ scrolled ? "bg-black top-0 py-2 shadow-md" : " bg-black/20 top-3 max-w-screen-xl rounded-3xl py-2"}`} >
  <div className=" flex flex-wrap items-center justify-between mx-auto px-7 py-3">
    <NavLink to="" className="flex items-center space-x-3 rtl:space-x-reverse">
     
        <img src={logo} className="w-[110px]" />
    </NavLink>
    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden  focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0  ">
        <li>
          <NavLink to="" className="block py-2 px-3 text-white rounded-sm md:bg-transparent md:text-[#E06343] md:p-0  " aria-current="page">Home</NavLink>
        </li>
        <li>
          <NavLink to="#about-me" className="block py-2 px-3 text-white rounded-sm  md:border-0  md:p-0   ">About Me</NavLink>
        </li>
        <li>
          <NavLink to="#services" className="block py-2 px-3 text-white rounded-sm  md:border-0  md:p-0   ">Services</NavLink>
        </li>
             <li>
          <NavLink to="#portfolio" className="block py-2 px-3 text-white rounded-sm  md:border-0  md:p-0   ">Portfolio</NavLink>
        </li>
        <li>
          <NavLink to="/allprojects" className="block py-2 px-3 text-white rounded-sm  md:border-0  md:p-0   ">All Projects</NavLink>
        </li>
        <li>
          <NavLink to="#contact-us" className="block py-2 px-3 text-white rounded-sm  md:border-0  md:p-0   ">Contact</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>

  </header>
  </>;
}
