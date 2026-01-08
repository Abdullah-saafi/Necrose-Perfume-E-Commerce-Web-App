import { FaFacebook, FaTiktok, FaHeart } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { PiSnapchatLogoFill } from "react-icons/pi";
import { AiFillInstagram } from "react-icons/ai";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { NavLink } from "react-router-dom";

const Footer = () => {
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

  const socialLinks = [
    { path: "/", name: "Facebook", lable: <FaFacebook /> },
    { path: "/", name: "Instagram", lable: <AiFillInstagram /> },
    { path: "/", name: "Twitter", lable: <BsTwitterX /> },
    { path: "/", name: "Snapchat", lable: <PiSnapchatLogoFill /> },
    { path: "/", name: "Tiktok", lable: <FaTiktok /> },
  ];

  return (
    <div className="Footer  pt-10">
      <div
        className={`MainNav flex flex-col-reverse md:flex-row  justify-between px-10 md:px-20 `}
      >
        <div className="menus  flex flex-col md:flex-row gap-20 py-10 md:py-10">
          <div className="QuickLinks ">
            <p className="text-lg font-bold">Quick Links</p>
            <ul className=" text-xl hover:text-gray-500  ">
              {navitems.map((items, i) => (
                <NavLink to={items.path} key={i}>
                  <li className="my-6 hover:text-black">{items.lable}</li>
                </NavLink>
              ))}
            </ul>
          </div>
          <div className="FollowLinks">
            <p className="text-lg font-bold mb-6">Follow us</p>
            <ul className=" text-xl hover:text-gray-500">
              {socialLinks.map((items, i) => (
                <NavLink to={items.path} key={i}>
                  <li className="my-4 hover:text-black flex items-center gap-2">
                    {items.name} {items.lable}
                  </li>
                </NavLink>
              ))}
            </ul>
          </div>
          <div className="InTouchLinks">
            <p className="text-lg font-bold mb-6">Get in touch</p>
            <div className="Contacts">
              <div className="email flex items-center gap-2">
                <IoCall />
                <p>03132388723</p>
              </div>
              <div className="number flex items-center gap-2 my-2">
                <MdEmail />
                <p>xyz@gmaul.comn</p>
              </div>
            </div>
          </div>

          <div className="Address">
            <p className="text-lg font-bold mb-6">Address</p>
            <span>
              Malir masilim landhi <br />{" "}
              <span className="text-xl font-bold"> karachi Paksitan</span>
            </span>
          </div>
        </div>
        <NavLink to={"/"}>
          <div className="">
            <img src="/imgs/blackLogo.png" alt="Logo" className={`h-25 `} />
          </div>
        </NavLink>
      </div>
      <div className="finalFooter flex flex-col md:flex-row justify-between items-center md:px-10 py-6 border-t border-b border-gray-200">
        <p>© 2026 Nacrose Pvt Ltd. XYZ @gmail.com</p>
        <h1 className="flex items-center ">
          Coded with:{" "}
          <NavLink
            to="https://abdullah-portfolio-react.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex items-center gap-1">
              <span className="text-red-600 text-xl pl-2">
                <FaHeart />
              </span>
              <span className="text-sm font-bold">ABDULLAH SAAFI</span>
            </div>
          </NavLink>
        </h1>
      </div>
    </div>
  );
};

export default Footer;
