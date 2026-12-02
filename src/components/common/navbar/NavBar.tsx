import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logo } from "../../../assets";
import ThreeLine from "../../smallcomp/ThreeLinr";
import PopUpForm from "../PopUpForm";

const Navbar = () => {
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleScroll = (id: string) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
    } else {
      const section = document.getElementById(id);
      section?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (!hash) return;

    const timer = window.setTimeout(() => {
      const section = document.getElementById(hash);
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location]);

  return (
    <nav
      className="top-0 z-50 flex items-center justify-between
        px-4 md:px-[72px]
        py-3
        bg-white text-black rounded-t-3xl"
    >
      <Link to="/" className="hover:underline">
        <img src={logo} alt="Trip In Minutes" className="h-8" />
      </Link>

      <div className="md:hidden">
        <ThreeLine />
      </div>

      <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-black">
        <li>
          <button
            type="button"
            className="cursor-pointer hover:text-indigo-600"
            onClick={() => handleScroll("about")}
          >
            About
          </button>
        </li>

        <li>
          <button
            type="button"
            className="cursor-pointer hover:text-indigo-600"
            onClick={() => handleScroll("corporate")}
          >
            Corporate
          </button>
        </li>

        <li>
          <button
            type="button"
            className="cursor-pointer hover:text-indigo-600"
            onClick={() => handleScroll("services")}
          >
            Services
          </button>
        </li>

        <li>
          <button
            type="button"
            className="cursor-pointer hover:text-indigo-600"
            onClick={() => handleScroll("destinations")}
          >
            Destinations
          </button>
        </li>

        <li>
          <button
            type="button"
            className="cursor-pointer hover:text-indigo-600"
            onClick={() => navigate("/contact")}
          >
            Contact
          </button>
        </li>

        <li>
          <button
            type="button"
            onClick={() => setIsPopUpOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Book a Trip
          </button>
        </li>
      </ul>

      <PopUpForm
        isOpen={isPopUpOpen}
        onClose={() => setIsPopUpOpen(false)}
      />
    </nav>
  );
};

export default Navbar;
