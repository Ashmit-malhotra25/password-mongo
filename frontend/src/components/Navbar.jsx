import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between text-white bg-purple-900 px-5 h-12 items-center hover:bg-purple-700 transition-colors duration-500 shadow-lg shadow-purple-900/30">
      <div className="font-bold text-3xl flex cursor-pointer">
        <span className="text-shadow-lg">Pass</span>
        <span className="text-green-300 text-shadow-lg">Mate</span>
        <div>
          <dotlottie-player
            className="w-[40px] h-[40px]"
            src="https://lottie.host/aa436100-9c96-436e-9142-c738f4c04f49/u3KwmpXK2H.lottie"
            background="transparent"
            speed="1"
            loop
            autoplay
          ></dotlottie-player>
        </div>
      </div>
      <div>
        <ul className="flex gap-4 font-medium">
          <a href="/Home">
            <li className="hover:font-bold hover:text-lg transition-all duration-200">
              Home
            </li>
          </a>
          <a href="/About">
            <li className="hover:font-bold hover:text-lg transition-all duration-200">
              About
            </li>
          </a>
          <a href="/Contact">
            <li className="hover:font-bold hover:text-lg transition-all duration-200 ">
              Contact
            </li>
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
