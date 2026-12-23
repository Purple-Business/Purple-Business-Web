import { act } from "react";
import { createRoot } from "react-dom/client";
import BrandDetailsModal from "@/components/business/brand-details/BrandDetailsModal";

let container;
let root;

beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
});

afterEach(() => {
    act(() => {
        root.unmount();
    });
    container.remove();
});

test("renders brand identity sections and closes via the close button", () => {
    const onOpenChange = jest.fn();

    act(() => {
        root.render(<BrandDetailsModal open={true} onOpenChange={onOpenChange} />);
    });

    expect(document.body.querySelector('[data-testid="brand-details-modal"]')).not.toBeNull();
    expect(document.body.querySelector('[data-testid="brand-name-value"]').textContent).toBe("Kairo Sushi");
    expect(document.body.querySelector('[data-testid="brand-fonts-value"]').textContent).toBe("Poppins, Heebo");
    expect(document.body.querySelectorAll('[data-testid^="brand-color-"]')).toHaveLength(3);
    expect(document.body.querySelectorAll('[data-testid^="brand-platform-"]')).toHaveLength(5);

    const closeBtn = document.body.querySelector('[data-testid="brand-details-close-btn"]');
    act(() => {
        closeBtn.click();
    });

    expect(onOpenChange).toHaveBeenCalledWith(false);
});
