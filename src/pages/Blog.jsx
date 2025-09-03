import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa6";
import Img1 from "../assets/image.png";
import Img2 from "../assets/image2.png";
import ems from "../assets/ems.png";
import yi from "../assets/yashilimtiyoz.png";
import { Link } from "react-router-dom";
const Blog = () => {
  return (
    <div className="container flex justify-center items-center pt-[40px]! flex-col gap-[20px]">
      <div className="flex gap-4 items-center">
        <h1 className="font-bold">Projects </h1>
        <Link to="/">
          <FaArrowLeft className="text-pink-500" />
        </Link>
      </div>
      <p className="text-center">
        Hello! On this page, you will get to know the projects I have worked on
        so far :)
      </p>
      <div className="bg-black max-w-[550px] w-full h-64 rounded-lg">
        <div className="flex p-2! gap-1">
          <div className="">
            <span className="bg-blue-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-purple-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-pink-500 box inline-block center w-3 h-3 rounded-full"></span>
          </div>
        </div>
        <div className="card__content p-2!">
          <img
            className="max-w-[300px] mb-[15px]! mx-auto!"
            src={Img1}
            alt="alt"
          />
          <div className="flex gap-2">
            <Link
              to={"http://93.188.83.196:8083/app/dashboard"}
              target="_blank"
              rel="noreferrer"
            >
              <FaExternalLinkAlt className="text-white" />
            </Link>
            <Link
              to={"https://github.com/Kibera-Technology/abis-admin"}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="text-white" />
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-black max-w-[550px] w-full h-64 rounded-lg">
        <div className="flex p-2! gap-1">
          <div className="">
            <span className="bg-blue-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-purple-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-pink-500 box inline-block center w-3 h-3 rounded-full"></span>
          </div>
        </div>
        <div className="card__content p-2!">
          <img
            className="max-w-[300px] mb-[15px]! mx-auto!"
            src={Img2}
            alt="alt"
          />
          <div className="flex gap-2">
            <FaExternalLinkAlt className="text-white opacity-50" />
            <Link
              to={"https://github.com/Shokhjahon03/ABMCanalitc"}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="text-white" />
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-black max-w-[550px] w-full h-64 rounded-lg">
        <div className="flex p-2! gap-1">
          <div className="">
            <span className="bg-blue-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-purple-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-pink-500 box inline-block center w-3 h-3 rounded-full"></span>
          </div>
        </div>
        <div className="card__content p-2!">
          <img
            className="max-w-[300px] mb-[15px]! mx-auto!"
            src={ems}
            alt="alt"
          />
          <div className="flex gap-2">
            <Link
              to={
                "http://87.237.234.187:8898/dashboard/list/?pageIndex=0&sortColumn=changed_on_delta_humanized&sortOrder=desc&viewMode=table"
              }
              target="_blank"
              rel="noreferrer"
            >
              <FaExternalLinkAlt className="text-white" />
            </Link>
            <Link
              to={"https://github.com/apache/superset"}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="text-white" />
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-black max-w-[550px] w-full h-64 rounded-lg">
        <div className="flex p-2! gap-1">
          <div className="">
            <span className="bg-blue-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-purple-500 inline-block center w-3 h-3 rounded-full"></span>
          </div>
          <div className="circle">
            <span className="bg-pink-500 box inline-block center w-3 h-3 rounded-full"></span>
          </div>
        </div>
        <div className="card__content p-2!">
          <img
            className="max-w-[300px] mb-[15px]! mx-auto!"
            src={yi}
            alt="alt"
          />
          <div className="flex gap-2">
            <Link
              to={"https://yashilimtiyoz.uz/f?p=108:101:7027305665144:::::"}
              target="_blank"
              rel="noreferrer"
            >
              <FaExternalLinkAlt className="text-white" />
            </Link>
            <FaGithub className="text-white opacity-50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
