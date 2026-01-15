import React from "react";
import "./Navbar.css";
import { Link} from "react-router-dom";

const Navbar = () => {
    

    return (
      <div>
        <nav className="bg-white shadow-md fixed w-full z-1 top-0 left-0">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link
              to="/hero"
              className="font-semibold hover:text-blue-600 font-mono text-[40px]"
            >
              My Travel
            </Link>
          </div>
        </nav>
        <div className="mt-20 p-6 text-center font-mono text-3xl">
          <h1>My Travelling Experience</h1>
        </div>
        <div className="flex flex-col items-center justify-evenly space-y-6 mt-2">
          <div className="h-16 w-16 rounded-full bg-blue-500"></div>
          <div className="h-16 w-16 rounded-full bg-orange-500"></div>
          <div className="h-16 w-16 rounded-full bg-green-500"></div>
        </div>
        <div className="grid grid-cols-3 gap-2 mx-2 mt-4">
          <div className="h-16  rounded-full bg-blue-500"></div>
          <div className="h-16  rounded-full bg-orange-500"></div>
          <div className="h-16  rounded-full bg-green-500"></div>
        </div>
        <div className="md:block hidden mt-20">
          <p className="text-black items-center justify-center flex">
            I appear on screen wider than 768px
          </p>
        </div>
        <div className="sm:bg-amber-500 md:bg-amber-800 mt-30">
          <p className="text-black items-center justify-center flex">
            I appear on screen wider than 768px
          </p>
        </div>
       
      </div>
    );
};
export default Navbar;
