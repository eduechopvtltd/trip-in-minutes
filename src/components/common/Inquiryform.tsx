import { useLocation, useNavigate } from "react-router-dom";
import { girlWithHat } from "../../assets";
import { useInquiryForm } from "../../hooks/useInquiryForm";

const Inquiryform = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { formData, status, isFormValid, handleInputChange, handleSubmit } =
    useInquiryForm();

  const handleExploreDestinations = () => {
    if (location.pathname !== "/") {
      navigate("/#destinations");
      return;
    }
    const section = document.getElementById("destinations");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="Inquiryform">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 md:px-20 items-start">
        {/* IMAGE - Mobile First */}
        <div className="relative order-1 lg:order-2">
          <div className="flex relative justify-center items-end lg:mt-0">
            <img
              src={girlWithHat}
              alt="Traveler"
              loading="lazy"
              className="w-[319px] h-[308px] lg:w-[705px] lg:h-[681px] object-contain mx-auto"
            />
          </div>
        </div>

        {/* FORM */}
        <div className="bg-white rounded-2xl px-6 pt-6 pb-4 shadow-md border border-gray-200 order-2 lg:order-1">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Name *"
              className="px-4 py-3 rounded-lg outline-none bg-gray-100 text-gray-800 placeholder-gray-500"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email *"
              className="px-4 py-3 rounded-lg outline-none bg-gray-100 text-gray-800 placeholder-gray-500"
              required
            />

            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleInputChange}
              placeholder="Mobile *"
              className="px-4 py-3 rounded-lg outline-none bg-gray-100 text-gray-800 placeholder-gray-500"
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleInputChange}
              className="px-4 py-3 h-56 rounded-lg outline-none bg-gray-100 text-gray-800 placeholder-gray-500 resize-none"
            />

            {status.info.msg && (
              <p
                role={status.info.error ? "alert" : "status"}
                className={`text-sm px-4 py-2 rounded-lg ${
                  status.info.error
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                }`}
              >
                {status.info.msg}
              </p>
            )}

            <div className="flex gap-3 mt-4">
              <button
                type="submit"
                disabled={!isFormValid || status.submitting}
                className="bg-indigo-900 text-white px-6 py-2 rounded-lg text-sm disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {status.submitting ? "Sending..." : "Send Inquiry"}
              </button>
              <button
                type="button"
                onClick={handleExploreDestinations}
                className="bg-white border px-6 py-2 rounded-lg text-sm hover:bg-gray-50"
              >
                Explore Destinations
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Inquiryform;
