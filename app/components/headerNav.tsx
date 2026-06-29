import { NavLink } from "react-router";

function getNavClass({ isActive }: { isActive: boolean }): string {
  return isActive ? "text-blue-700 underline" : "";
}

export default function HeaderNav() {
  return (
    <nav className="flex gap-15 justify-evenly text-lg font-medium">
      <NavLink to="/" className={getNavClass}>
        Home
      </NavLink>
      <NavLink to="about" className={getNavClass}>
        About
      </NavLink>
      <NavLink to="contact" className={getNavClass}>
        Contact
      </NavLink>
    </nav>
  );
}
