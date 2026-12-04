import { renderHook, act } from "@testing-library/react";
import { usePostForm } from "./use-post-form";
import { uploadFile } from "@/infrastructure/actions/upload.actions";
import { upsertPost } from "@/domains/blog/actions/post.actions";
import { PostFormData } from "@/domains/blog/domain/post.schema";

jest.mock("canvas", () => ({}));

jest.mock("@/infrastructure/actions/upload.actions", () => ({
  uploadFile: jest.fn(),
}));
jest.mock("@/domains/blog/actions/post.actions", () => ({
  upsertPost: jest.fn(),
}));

describe("usePostForm", () => {
  const mockUpload = uploadFile as jest.Mock;
  const mockUpsert = upsertPost as jest.Mock;

  const validPostData: PostFormData = {
    title: "Test Title",
    content: "Content ".repeat(200),
    coverUrl: "",
    categories: [1],
    slug: "test-slug",
    author: "Test Author",
    resume:
      "This is a test resume that is long enough to satisfy the minimum length requirement.",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should handle file change", () => {
    const { result } = renderHook(() => usePostForm());
    const file = new File(["content"], "test.jpg", { type: "image/jpeg" });

    const event = {
      target: { files: [file] } as unknown as EventTarget & HTMLInputElement,
    } as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleFileChange(event);
    });

    expect(result.current.file).toBe(file);
  });

  it("should post successfully with file", async () => {
    mockUpload.mockResolvedValue("/uploads/test.jpg");
    mockUpsert.mockResolvedValue({ success: true });

    const { result } = renderHook(() => usePostForm());
    const file = new File(["content"], "test.jpg", { type: "image/jpeg" });

    await act(async () => {
      await result.current.handlePostFormSubmit(validPostData, file);
    });

    expect(mockUpload).toHaveBeenCalled();
    expect(mockUpsert).toHaveBeenCalledWith(
      expect.objectContaining({ coverUrl: "/uploads/test.jpg" }),
    );
    expect(result.current.successMessage).toBe("Postagem feita com sucesso");
    expect(result.current.errorMessage).toBeNull();
  });

  it("should post successfully without file", async () => {
    mockUpsert.mockResolvedValue({ success: true });
    const { result } = renderHook(() => usePostForm());

    const dataWithCover = { ...validPostData, coverUrl: "existing.jpg" };

    await act(async () => {
      await result.current.handlePostFormSubmit(dataWithCover, null);
    });

    expect(mockUpload).not.toHaveBeenCalled();
    expect(mockUpsert).toHaveBeenCalledWith(
      expect.objectContaining({ coverUrl: "existing.jpg" }),
    );
    expect(result.current.successMessage).toBe("Postagem feita com sucesso");
  });

  it("should handle errors", async () => {
    mockUpsert.mockRejectedValue(new Error("Fail"));
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const { result } = renderHook(() => usePostForm());

    await act(async () => {
      await result.current.handlePostFormSubmit(validPostData, null);
    });

    expect(result.current.errorMessage).toContain("Erro ao criar a postagem");
    consoleSpy.mockRestore();
  });
});
