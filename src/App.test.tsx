import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderAt(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );
}

describe("Trip in Minutes App", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders hero heading on home route", () => {
    renderAt("/");
    expect(screen.getByText(/Travel Simplified\./i)).toBeInTheDocument();
    expect(screen.getByText(/Experiences Amplified\./i)).toBeInTheDocument();
  });

  test("switches between Domestic and International destinations", () => {
    renderAt("/");
    expect(screen.getByText("Goa")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /INTERNATIONAL/i }));
    expect(screen.getByText("Malaysia")).toBeInTheDocument();
    expect(screen.getByText("Saudi Arabia")).toBeInTheDocument();
  });

  test("toggles FAQ accordion answers", () => {
    renderAt("/");
    const faqButton = screen.getByRole("button", {
      name: /Who is Trip in Minutes for\?/i,
    });
    expect(faqButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(faqButton);
    expect(faqButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(/We design travel for everyone/i)
    ).toBeInTheDocument();
  });

  test("preselects Visa Services when clicking Visa tab", () => {
    renderAt("/");
    fireEvent.click(screen.getByRole("button", { name: "Visa" }));

    expect(
      screen.getByRole("dialog", { name: /Trip inquiry form/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Visa Services")).toBeInTheDocument();
  });

  test("renders /about, /contact, and /privacy-policy routes with consistent mailto", () => {
    const aboutRender = renderAt("/about");
    expect(
      screen.getByRole("heading", { name: /About Us/i, level: 1 })
    ).toBeInTheDocument();
    aboutRender.unmount();

    const contactRender = renderAt("/contact");
    expect(
      screen.getByRole("heading", { name: /Contact us/i, level: 1 })
    ).toBeInTheDocument();
    contactRender.unmount();

    renderAt("/privacy-policy");
    const mailLinks = screen.getAllByRole("link", {
      name: "hello@tripinminutes.in",
    });
    expect(mailLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of mailLinks) {
      expect(link).toHaveAttribute("href", "mailto:hello@tripinminutes.in");
    }
  });

  test("shows confirmation message after successful inquiry submission", async () => {
    const mockFetch = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true" }),
    } as Response);

    renderAt("/contact");

    fireEvent.change(screen.getByPlaceholderText("Name *"), {
      target: { value: "Asha" },
    });
    fireEvent.change(screen.getByPlaceholderText("Email *"), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Mobile *"), {
      target: { value: "9876543210" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Inquiry/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Message sent successfully!")
      ).toBeInTheDocument();
    });
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });
});
