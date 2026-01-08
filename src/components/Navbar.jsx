import { useEffect, useState } from "react";
import { IoMdMenu, IoIosSearch } from "react-icons/io";
import { NavLink } from "react-router-dom";
import {
  IoCartOutline,
  IoPersonOutline,
  IoCloseOutline,
} from "react-icons/io5";

const Navbar = () => {
  const [sideBar, setSidebar] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navitems = [
    { path: "/", lable: "Home" },
    { path: "/discount-section", lable: "Hot Sale" },
    { path: "/bestseller-section", lable: "Best Seller Collections" },
    { path: "/premium-section", lable: "Premium Collections" },
    { path: "/newarrival-section", lable: "New Arrival" },
    { path: "/man-section", lable: "Man" },
    { path: "/woman-section", lable: "Women" },
    { path: "/unisex-section", lable: "Unisex" },
  ];

  return (
    <div className="Navbar  ">
      <div
        className={`MainNav flex justify-between items-center px-2 md:px-15  hover:bg-white hover:text-black  group transition duration-300 ease-in-out w-full fixed top-0 z-50 ${
          scroll
            ? "bg-white text-black shadow-2xl"
            : "bg-transparent text-white"
        }`}
      >
        <div className="left dFlex gap-6">
          <div
            className="menu flex justify-center items-center gap-1 md:gap-4 cursor-pointer"
            onClick={() => {
              setSidebar(true);
            }}
          >
            <p className="text-2xl">
              <IoMdMenu />
            </p>
            <p className="text-sm">Menu</p>
          </div>
          <NavLink to={"/search"}>
            <div className="search  gap-2 hidden md:flex md:justify-center md:items-center">
              <p className="text-2xl">
                <IoIosSearch />
              </p>
              <p className="text-sm">Search</p>
            </div>
          </NavLink>
        </div>
        <NavLink to={"/"}>
          <div className="center-logo hover:img">
            <img
              src="/imgs/blackLogo.png"
              alt="Logo"
              className={`h-15 md:h-25   group-hover:block ${
                scroll ? "block" : "hidden"
              }`}
            />
            <img
              src="/imgs/whiteLogo.png"
              alt="Logo"
              className={`h-15 md:h-25   group-hover:hidden ${
                scroll ? "hidden" : ""
              }`}
            />
          </div>
        </NavLink>
        <div className="right dFlex gap-5 ">
          <div className="contact dFlex gap-3 ">
            <NavLink to={"/contact"}>
              <p className="text-sm hidden md:block">Call Us</p>
            </NavLink>
            <NavLink to={"/cart"}>
              <p className="text-xl">
                <IoCartOutline />
              </p>
            </NavLink>
            <NavLink to={"/account "}>
              <p className="text-xl hidden md:block">
                <IoPersonOutline />
              </p>
            </NavLink>
          </div>
        </div>
      </div>
      <div
        className={`sideBar h-screen bg-white text-black left-0 top-0 py-10 px-10 sm:px-20  z-100   transform transition-transform duration-500 fixed ${
          sideBar ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div
          className="flex items-center gap-1 text-[10px] mb-10 cursor-pointer"
          onClick={() => {
            setSidebar(false);
          }}
        >
          <p className="text-xl">
            <IoCloseOutline />
          </p>
          <p>Close</p>
        </div>
        <ul className=" text-xl hover:text-gray-500 border-b border-gray-300 ">
          {navitems.map((items, i) => (
            <NavLink to={items.path} key={i}>
              <li className="my-6 hover:text-black">{items.lable}</li>
            </NavLink>
          ))}
        </ul>
        <NavLink to={"/contact"}>
          <p className=" text-sm text-gray-500 border-b border-gray-300 py-10 ">
            Contact Us
          </p>
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
