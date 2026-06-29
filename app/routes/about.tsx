import type { Route } from "./+types/about";
import groupOfCats from "../../public/group-of-cats.jpg";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Page" },
    { name: "description", content: "Welcome to About page!" },
  ];
}

export default function About() {
  return (
    <div className=" flex flex-col h-full ">
      <section className="flex-1 flex flex-col justify-center items-center gap-2 py-10 shadow bg-[#E8F1FC]">
        <h1 className="text-3xl font-bold">About Us</h1>
        <p className="tracking-wide text-lg text-gray-700 font-medium">
          We are building a better web, one step at a time.
        </p>
      </section>

      <section className="w-full h-[70%] flex justify-center items-center gap-5 px-10">
        <img src={groupOfCats} alt="" className="w-80" />

        <div className="flex flex-col gap-3">
          <h3 className="font-medium text-2xl">Who We Are</h3>
          <p className="text-md">
            Welcome app is a mini project designed to help you understand the
            basics of React Router V8: Framework Mode.
          </p>

          <p className="text-sm">
            Our goal is to make learning structured, practical, and enjoyable,
          </p>
        </div>
      </section>
    </div>
  );
}
