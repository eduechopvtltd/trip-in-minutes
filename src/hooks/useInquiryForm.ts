import { useCallback, useEffect, useRef, useState } from "react";

const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/hello@tripinminutes.in";

export interface InquiryFormValues {
  name: string;
  email: string;
  mobile: string;
  services: string[];
  message: string;
}

export interface InquiryStatus {
  submitted: boolean;
  submitting: boolean;
  info: {
    error: boolean;
    msg: string;
  };
}

interface UseInquiryFormOptions {
  includeServices?: boolean;
  onSuccess?: () => void;
}

const INITIAL_VALUES: InquiryFormValues = {
  name: "",
  email: "",
  mobile: "",
  services: [],
  message: "",
};

const INITIAL_STATUS: InquiryStatus = {
  submitted: false,
  submitting: false,
  info: { error: false, msg: "" },
};

/**
 * Shared inquiry form state and FormSubmit submission handler used across
 * hero, page-level, and modal inquiry forms.
 */
export function useInquiryForm(options: UseInquiryFormOptions = {}) {
  const { includeServices = false, onSuccess } = options;
  const [formData, setFormData] = useState<InquiryFormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<InquiryStatus>(INITIAL_STATUS);
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const setServices = useCallback((services: string[]) => {
    setFormData((prev) => ({ ...prev, services }));
  }, []);

  const resetForm = useCallback(() => {
    setFormData(INITIAL_VALUES);
    setStatus(INITIAL_STATUS);
  }, []);

  const isFormValid = Boolean(
    formData.name.trim() && formData.email.trim() && formData.mobile.trim()
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!isFormValid || status.submitting) return;

      setStatus({
        submitted: false,
        submitting: true,
        info: { error: false, msg: "" },
      });

      const payload: Record<string, string> = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        message: formData.message.trim(),
      };

      if (includeServices) {
        payload.services = formData.services.length
          ? formData.services.join(", ")
          : "Not Selected";
      }

      try {
        const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.message || "Form submission failed");
        }

        if (!isMountedRef.current) return;

        setStatus({
          submitted: true,
          submitting: false,
          info: { error: false, msg: "Message sent successfully!" },
        });
        setFormData(INITIAL_VALUES);
        onSuccessRef.current?.();
      } catch {
        if (!isMountedRef.current) return;

        setStatus({
          submitted: false,
          submitting: false,
          info: { error: true, msg: "Something went wrong. Please try again." },
        });
      }
    },
    [formData, includeServices, isFormValid, status.submitting]
  );

  return {
    formData,
    setFormData,
    status,
    isFormValid,
    handleInputChange,
    setServices,
    resetForm,
    handleSubmit,
  };
}
