import Navbar from "../components/anth/Navbar";
import AOS from "aos";
import { FaReact, FaVuejs } from "react-icons/fa";
import "aos/dist/aos.css";
import { useEffect, useRef } from "react";
import Minifooter from "../components/Minifooter";
const Home = () => {
  const audioRef = useRef(null);
  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);
  return (
    <>
      <audio
        id="bg-music"
        ref={audioRef}
        src="./../PatrikPietschmann-youtubevideo#4y33h81phKU.mp3"
        autoPlay
      />
      <header className="w-full">
        <Navbar />

        <div style={{ marginTop: 50 }} className="container">
          <div className=" w-full flex flex-col items-center ">
            <h2 className="" data-aos="fade-up" data-aos-duration="1500">
              Turning Ideas into Reality
            </h2>
            <h1
              className="text-[60px] font-light"
              data-aos="fade-up"
              data-aos-duration="1800"
            >
              Shohjahon
            </h1>
            <h3
              data-aos="fade-up"
              data-aos-duration="2100"
              style={{ marginTop: 20 }}
              className="text-white"
            >
              FrontEnd Developer
            </h3>
          </div>
          <div
            style={{ marginTop: 30 }}
            className=" w-full flex gap-5 flex-wrap justify-center"
          >
            <div className="card flex justify-center items-center">
              <FaReact style={{ fontSize: 40, color: "white" }} />
            </div>
            <div className="card flex justify-center items-center">
              <FaVuejs style={{ fontSize: 40, color: "white" }} />
            </div>
          </div>
        </div>
      </header>
      <Minifooter />
    </>
  );
};

export default Home;
