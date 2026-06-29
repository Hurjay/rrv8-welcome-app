import type { Route } from "./+types/home";
import heroIcon from "../../public/hero-icon.jpg";
import { RiComputerLine } from "react-icons/ri";
import { FaCode } from "react-icons/fa6";
import { BsPeopleFill } from "react-icons/bs";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home Page" },
    { name: "description", content: "Welcome to Home page!" },
  ];
}

export default function Home() {
  return (
    <div className="h-full flex flex-col ">
      {/* Hero Section */}
      <section className="flex-1  w-full flex justify-evenly items-center gap-5 p-5 bg-[#E8F1FC]">
        <img
          src={heroIcon}
          alt="hero-icon"
          className="w-60 h-60 rounded-lg shadow-md"
        />

        <div className=" flex flex-col gap-3 p-5">
          <h1 className="text-4xl md:text-5xl font-semibold">
            Welcome to <br /> Welcome App
          </h1>
          <p className="text-gray-700 font-medium">
            A simple application built with <br /> React Router V8: Framework
            Mode.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 shadow-md cursor-pointer text-white font-medium rounded p-2 self-start">
            Get started
          </button>
        </div>
      </section>

      {/* Section */}
      <section className="w-full h-[38%] flex justify-between mt-5 p-6">
        <div className="p-3 w-1/3 shadow-sm flex flex-col items-center justify-center">
          <RiComputerLine size={32} className="text-blue-500" />
          <h3 className="text-xl font-medium">Learn</h3>
          <p className="text-center">Step by step learning experience.</p>
        </div>
        <div className="p-3 w-1/3 shadow-sm flex flex-col items-center justify-center">
          <FaCode size={32} className="text-blue-500" />
          <h3 className="text-xl font-medium">Build</h3>
          <p className="text-center">Build modern web apps with confidence.</p>
        </div>
        <div className="p-3 w-1/3 shadow-sm flex flex-col items-center justify-center">
          <BsPeopleFill size={32} className="text-blue-500" />
          <h3 className="text-xl font-medium">Grow</h3>
          <p className="text-center">
            Grow your skills and build amazing things.
          </p>
        </div>
      </section>
    </div>
  );
}
