import { NavLink } from "react-router";
import HeaderNav from "./headerNav";

export default function Header() {
  return (
    <header className="flex justify-between shadow p-6 items-center ">
      <NavLink to={"/"}>
        <h1 className="text-2xl font-semibold text-blue-600">Welcome App</h1>
      </NavLink>

      <HeaderNav />
    </header>
  );
}
