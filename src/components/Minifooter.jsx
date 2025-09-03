import React from "react";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { Link } from "react-router-dom";
const Minifooter = () => {
  return (
    <div className=" fixed bottom-2 left-0 w-dvw h-[25px] flex justify-center items-center  text-white gap-1">
      <Link
        to={"tel:+998949876525"}
        style={{ width: "30px", height: "30px" }}
        className="card flex justify-center items-center"
      >
        <FaPhoneVolume className="ml-2 text-white " />
      </Link>
      <Link
        to={"https://t.me/react_J_S"}
        target="_blank"
        rel="noopener noreferrer"
        style={{ width: "30px", height: "30px" }}
        className="card flex justify-center items-center"
      >
        <FaTelegram className="ml-2 text-white  " />
      </Link>
      <Link
        to={"https://github.com/Shokhjahon03"}
        target="_blank"
        rel="noopener noreferrer"
        style={{ width: "30px", height: "30px" }}
        className="card flex justify-center items-center"
      >
        <SiGithub className="ml-2 text-white  " />
      </Link>
      <Link
        to={"https://www.linkedin.com/in/shohjahon-quvvatov-09a25227b/"}
        target="_blank"
        rel="noopener noreferrer"
        style={{ width: "30px", height: "30px" }}
        className="card flex justify-center items-center"
      >
        <FaLinkedin className="ml-2 text-white  " />
      </Link>
      <Link
        to={"mailto:quvvatovshohjahon707@gmail.com"}
        style={{ width: "30px", height: "30px" }}
        className="card flex justify-center items-center"
      >
        <HiOutlineMail className="ml-2 text-white  " />
      </Link>
    </div>
  );
};

export default Minifooter;
