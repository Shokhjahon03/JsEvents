import { Link } from "react-router-dom";
import styles from "../../style/Navbar.module.css";
const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-around p-4 h-[50px]">
      <i className="bxr  bx-grid-row-bottom text-[20px]"></i>
      <ul className="flex space-x-4 gap-4">
        {/* <Link className="text-[12px]" to="/">
          Home
        </Link> */}
        <Link className="text-[12px]" to="/blog">
          Blog
        </Link>
        {/* <Link className="text-[12px]" to="/contact">
          Contact
        </Link> */}
      </ul>
    </nav>
  );
};

export default Navbar;
