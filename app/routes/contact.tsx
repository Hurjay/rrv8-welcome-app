import type { Route } from "./+types/contact";
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact Page" },
    { name: "description", content: "Welcome to Contact page!" },
  ];
}

export default function Contact() {
  return (
    <div className=" flex flex-col h-full">
      <section className="flex-1 flex flex-col justify-center items-center gap-2 shadow bg-[#E8F1FC]">
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="tracking-wide text-lg text-gray-700 font-medium">
          We'd love to hear from you!
        </p>
      </section>

      <section className="w-full h-[70%] flex gap-5 p-10  ">
        <section className="w-[45%] ">
          <div className="gap-2 h-1/3 flex items-center">
            <MdOutlineMail size={35} className="text-blue-500" />
            <div>
              <h3 className="font-medium">Email</h3>
              <div className="text-sm">welcomeapp@gmail.com</div>
            </div>
          </div>

          <div className="gap-2 h-1/3 flex items-center">
            <FaPhoneAlt size={30} className="text-blue-500" />
            <div>
              <h3 className="font-medium">Phone</h3>
              <div className="text-sm">+1 (555) 123-4567</div>
            </div>
          </div>

          <div className="gap-2 h-1/3 flex items-center">
            <FaLocationDot size={32} className="text-blue-500" />
            <div>
              <h3 className="font-medium">Location</h3>
              <div className="text-sm">
                Barangay San Antonio, Makati City, 1203 Metro Manila
              </div>
            </div>
          </div>
        </section>

        <form className="w-[55%] flex flex-col gap-5 py-10  p-5">
          <label className="text-2xl font-semibold">Contact Form</label>
          <div className="flex w-full gap-5">
            <input
              type="text"
              placeholder="Name"
              className="border border-gray-300 shadow-md rounded px-5 py-1 w-1/2"
            />
            <input
              type="text"
              placeholder="Email"
              className="border border-gray-300 shadow-md rounded px-5 py-1 w-1/2"
            />
          </div>
          <textarea
            placeholder="Message"
            className="flex-1 border border-gray-300 shadow-md rounded-md p-5"
          ></textarea>
          <button className="bg-blue-600 hover:bg-blue-700 shadow-md cursor-pointer text-white font-medium rounded px-4  py-2  self-start">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
