import { Link } from "react-router";
import { FaFacebookSquare, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function FooterNav() {
  return (
    <nav className="flex gap-5">
      <Link to="https://facebook.com">
        <FaFacebookSquare size={20} />
      </Link>

      <Link to="https://github.com">
        <FaGithub size={20} />
      </Link>

      <Link to="https://x.com">
        <FaXTwitter size={20} />
      </Link>
    </nav>
  );
}
