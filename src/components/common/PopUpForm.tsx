import { useEffect, useRef } from "react";
import { MultiSelect } from "primereact/multiselect";
import { useInquiryForm } from "../../hooks/useInquiryForm";

const servicesList = [
  "Hotels",
  "Flights",
  "Packages",
  "Visa Services",
  "MICE",
  "Transportation",
];

const serviceOptions = servicesList.map((service) => ({
  label: service,
  value: service,
}));

const SERVICE_ALIASES: Record<string, string> = {
  Visa: "Visa Services",
};

interface PopUpFormProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

const PopUpForm = ({
  isOpen,
  onClose,
  defaultService = "Not Selected",
}: PopUpFormProps) => {
  const closeTimerRef = useRef<number | null>(null);

  const {
    formData,
    setFormData,
    status,
    isFormValid,
    handleInputChange,
    setServices,
    resetForm,
    handleSubmit,
  } = useInquiryForm({
    includeServices: true,
    onSuccess: () => {
      closeTimerRef.current = window.setTimeout(onClose, 1500);
    },
  });

  useEffect(() => {
    const normalizedService = SERVICE_ALIASES[defaultService] ?? defaultService;

    if (
      isOpen &&
      normalizedService &&
      normalizedService !== "Not Selected" &&
      servicesList.includes(normalizedService)
    ) {
      setFormData((prev) => {
        if (!prev.services.includes(normalizedService)) {
          return { ...prev, services: [...prev.services, normalizedService] };
        }
        return prev;
      });
    }

    if (!isOpen) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      resetForm();
    }

    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [isOpen, defaultService, resetForm, setFormData]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Trip inquiry form"
    >
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="relative bg-white w-[95%] max-w-2xl rounded-2xl shadow-xl max-h-[75vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-1.5 sm:top-4 right-4 text-3xl text-gray-500 hover:text-gray-800"
        >
          ×
        </button>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 p-8 sm:p-12"
        >
          <div className="flex flex-col gap-1">
            <MultiSelect
              selectedItemsLabel="{0} services selected"
              value={formData.services}
              options={serviceOptions}
              onChange={(e) => setServices(e.value ?? [])}
              placeholder="Select Services"
              display="chip"
              maxSelectedLabels={5}
              showSelectAll
              selectAllLabel="Select All Services"
              className="w-full px-4 py-3 bg-gray-100 rounded-lg"
              panelClassName="max-h-40 bg-white"
            />
          </div>

          <input
            type="text"
            name="name"
            placeholder="Name *"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="px-4 py-3 bg-gray-100 rounded-lg"
          />
          <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="px-4 py-3 bg-gray-100 rounded-lg"
          />
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile *"
            value={formData.mobile}
            onChange={handleInputChange}
            required
            className="px-4 py-3 bg-gray-100 rounded-lg"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows={5}
            placeholder="Message"
            className="px-4 py-3 bg-gray-100 rounded-lg"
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

          <button
            type="submit"
            disabled={!isFormValid || status.submitting}
            className="bg-indigo-900 text-white py-2 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {status.submitting ? "Sending..." : "Send Inquiry"}
          </button>
        </form>

        <style>
          {`
.p-multiselect-header {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 12px !important;
  min-height: 44px !important;
  padding: 8px 12px !important;
  white-space: nowrap !important;
}

.p-multiselect-header label {
  font-size: 14px;
  line-height: 1.4 !important;
  white-space: nowrap !important;
}

.p-multiselect-header .p-checkbox {
  margin: 0 !important;
  display: inline-flex !important;
  align-items: center !important;
}

.p-multiselect-item {
  display: flex !important;
  align-items: center !important;
  padding: 0 12px !important;
}

.p-multiselect-item > div {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  width: auto !important;
}

.p-multiselect-item label {
  margin: 0 !important;
  white-space: nowrap;
  margin-left: 10px !important;
  font-size: 14px;
  cursor: pointer;
  display: flex !important;
  align-items: center !important;
}

.p-multiselect-item,
.p-multiselect-item.p-highlight {
  height: 40px !important;
  min-height: 40px !important;
  padding: 0 12px !important;
  display: flex !important;
  align-items: center !important;
}

.p-multiselect-label-container {
  display: flex !important;
  flex-wrap: nowrap !important;
  overflow-x: auto !important;
}

.p-multiselect-token {
  margin-right: 6px !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 4px !important;
  white-space: nowrap;
}

.p-multiselect-item input {
  margin: 0 !important;
}

.p-multiselect-item .p-checkbox-icon {
  display: none !important;
}

.p-multiselect-item .p-checkbox {
  box-shadow: none !important;
  margin-right: 4px !important;
}

.p-multiselect,
.p-multiselect-panel,
.p-multiselect-items,
.p-multiselect-item {
  background-color: #ffffff !important;
}

.p-multiselect {
  background-color: #f3f4f6 !important;
  border-color: #d1d5db !important;
}

.p-multiselect-trigger {
  background-color: #e5e7eb !important;
  color: #6b7280 !important;
}

.p-multiselect-trigger-icon {
  color: #6b7280 !important;
}

.p-multiselect:hover {
  border-color: #9ca3af !important;
}
`}
        </style>
      </div>
    </div>
  );
};

export default PopUpForm;
