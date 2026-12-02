import { useInquiryForm } from "../../hooks/useInquiryForm";

const FormHomePage = () => {
  const { formData, status, isFormValid, handleInputChange, handleSubmit } =
    useInquiryForm();

  return (
    <div
      className="bg-transparent
        p-4 sm:p-6
        rounded-2xl
        w-full max-w-[259px]
        sm:max-w-none
        lg:w-[420px]
        mx-auto
        -mt-2 sm:mt-0"
    >
      <form className="flex flex-col gap-1 sm:gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          className="h-[29px] sm:h-[50px] w-full sm:w-[448px]
            px-4 py-2 sm:py-3
            rounded-lg bg-transparent border border-white/40
            text-white text-[8px] sm:text-[15px] placeholder-white/70 focus:outline-none"
          placeholder="Name *"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
          className="h-[29px] sm:h-[50px] w-full sm:w-[448px]
            px-4 py-2 sm:py-3
            rounded-lg bg-transparent border border-white/40
            text-white text-[8px] sm:text-[15px] placeholder-white/70 focus:outline-none"
          placeholder="Email *"
        />

        <input
          type="tel"
          name="mobile"
          value={formData.mobile}
          onChange={handleInputChange}
          required
          className="h-[29px] sm:h-[50px] w-full sm:w-[448px]
            px-4 py-2 sm:py-3
            rounded-lg bg-transparent border border-white/40
            text-white text-[8px] sm:text-[15px] placeholder-white/70 focus:outline-none"
          placeholder="Mobile *"
        />

        <textarea
          name="message"
          value={formData.message}
          rows={5}
          onChange={handleInputChange}
          className="h-[106px] sm:h-[184px] w-full sm:w-[448px]
            px-4 py-2 sm:py-3
            rounded-lg bg-transparent border border-white/40
            text-white text-[8px] sm:text-[15px] placeholder-white/70 focus:outline-none"
          placeholder="Message"
        />

        {status.info.msg && (
          <p
            role={status.info.error ? "alert" : "status"}
            className={`text-xs sm:text-sm px-3 py-2 rounded-lg text-center ${
              status.info.error
                ? "bg-red-500/80 text-white"
                : "bg-emerald-600/85 text-white"
            }`}
          >
            {status.info.msg}
          </p>
        )}

        <div className="flex justify-center gap-2 sm:gap-3 mt-3 sm:mt-4 flex-nowrap">
          <button
            type="submit"
            disabled={!isFormValid || status.submitting}
            className="bg-indigo-900 hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed px-3 py-2 sm:px-6 sm:py-3 rounded-lg text-[10px] sm:text-sm whitespace-nowrap text-white flex items-center justify-center"
          >
            {status.submitting ? "Sending..." : "Send Inquiry"}
          </button>

          <button
            type="button"
            onClick={() => {
              const section = document.getElementById("destinations");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-white/90 text-black hover:bg-slate-400 px-3 py-2 sm:px-6 sm:py-3 min-w-[110px] sm:min-w-[200px] rounded-lg text-[10px] sm:text-sm whitespace-nowrap font-semibold text-center"
          >
            Explore Destinations
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormHomePage;
