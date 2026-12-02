import { Email, Facebook, Instagram, linkdlin, Phone } from "../../assets";

const MobContactBar = () => {
  return (
    <div className="lg:hidden w-full bg-[#1f2357] text-white">
      <div
        className="flex items-center justify-between px-1 py-[6px]
          text-[8px] sm:text-[8px] lg:text-[12px] leading-tight"
      >
        {/* Phone */}
        <div className="flex items-center gap-1 whitespace-nowrap">
          <img src={Phone} alt="Phone Icon" className="h-[12px] w-[12px]" />
          <a href="tel:+917411605384" className="hover:underline">
            +91 7411605384
          </a>
          <span>/</span>
          <a href="tel:+919082291898" className="hover:underline">
            9082291898
          </a>
        </div>

        {/* Email */}
        <div className="flex items-center gap-0.5 ml-1 mr-0 whitespace-nowrap">
          <img src={Email} alt="Email Icon" className="h-[12px] w-[12px]" />
          <a href="mailto:hello@tripinminutes.in" className="hover:underline">
            hello@tripinminutes.in
          </a>
        </div>

        {/* Follow Us */}
        <div className="flex items-center gap-1 whitespace-nowrap">
          <span>Follow Us:</span>

          <a
            href="https://www.facebook.com/tripinminutes"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={Facebook}
              alt="Facebook"
              className="h-[12px] w-[12px] cursor-pointer"
            />
          </a>

          <a
            href="https://www.instagram.com/tripinminutes/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={Instagram}
              alt="Instagram"
              className="h-[12px] w-[12px] cursor-pointer"
            />
          </a>

          <a
            href="https://www.linkedin.com/company/tripinminutes/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={linkdlin}
              alt="LinkedIn"
              className="h-[12px] w-[12px] cursor-pointer"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobContactBar;
