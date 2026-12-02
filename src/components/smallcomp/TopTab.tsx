import React, { useEffect, useState } from "react";
import PopUpForm from "../common/PopUpForm";

const tabs = [
  { label: "Flights", value: "Flights" },
  { label: "Hotels", value: "Hotels" },
  { label: "Packages", value: "Packages" },
  { label: "Visa", value: "Visa Services" },
  { label: "Transportation", value: "Transportation" },
];

const TopTab: React.FC = () => {
  const [show, setShow] = useState(true);
  const [clickedTab, setClickedTab] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY < 120);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <PopUpForm
        isOpen={clickedTab !== ""}
        onClose={() => setClickedTab("")}
        defaultService={clickedTab}
      />
      <div
        className={`
          fixed left-1/2 md:mx-10 -translate-x-1/2 top-[85px] md:top-[72px]
          z-30 w-full px-4 transition-all duration-300
          ${show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}
        `}
      >
        <div
          className="
            mx-auto
            max-w-[92%] md:max-w-fit
            bg-white
            rounded-xl
            shadow-lg
            px-2 sm:px-3 md:px-6
            py-2 sm:py-3
            flex flex-nowrap
            items-start md:items-center
            justify-between
            overflow-hidden
          "
        >
          {tabs.map((tab, index) => (
            <React.Fragment key={tab.label}>
              <button
                type="button"
                className="
                  px-0.5 sm:px-2
                  text-[9.5px] sm:text-[13px] md:text-[15px]
                  font-medium
                  whitespace-nowrap
                  shrink-0
                  cursor-pointer
                  transition-colors duration-200
                  hover:text-indigo-600
                "
                onClick={() => setClickedTab(tab.value)}
              >
                {tab.label}
              </button>
              {index !== tabs.length - 1 && (
                <span
                  aria-hidden="true"
                  className="
                    mx-0.5 md:mx-2
                    h-5 md:h-6
                    w-[1px]
                    bg-black/40
                    md:bg-gradient-to-b
                    md:from-transparent md:via-black/45 md:to-transparent
                  "
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
};

export default TopTab;
