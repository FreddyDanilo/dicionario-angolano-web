import { render, screen, fireEvent } from "@testing-library/react";
import { Modal } from "./modal";

describe("Modal", () => {
  it("should render modal children into document.body", () => {
    const handleClose = jest.fn();
    render(
      <Modal onCloseModal={handleClose}>
        <div>Modal Content Here</div>
      </Modal>,
    );

    expect(screen.getByText("Modal Content Here")).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("should call onCloseModal when clicking outside the content", () => {
    const handleClose = jest.fn();
    render(
      <Modal onCloseModal={handleClose}>
        <div>Modal Content</div>
      </Modal>,
    );

    const dialogBackdrop = screen.getByRole("dialog");
    fireEvent.click(dialogBackdrop);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("should not call onCloseModal when clicking inside the content", () => {
    const handleClose = jest.fn();
    render(
      <Modal onCloseModal={handleClose}>
        <div data-testid="content">Modal Content</div>
      </Modal>,
    );

    fireEvent.click(screen.getByTestId("content"));
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("should call onCloseModal when Escape key is pressed", () => {
    const handleClose = jest.fn();
    render(
      <Modal onCloseModal={handleClose}>
        <div>Content</div>
      </Modal>,
    );

    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("should lock body scroll on mount and restore on unmount", () => {
    const handleClose = jest.fn();
    const { unmount } = render(
      <Modal onCloseModal={handleClose}>
        <div>Content</div>
      </Modal>,
    );

    expect(document.body.style.overflow).toBe("hidden");

    unmount();
    expect(document.body.style.overflow).toBe("unset");
  });
});
