import { approveRevision, rejectRevision } from "./revisions.actions";
import { getRevision, updateRevision } from "../data-access/revision.repository";
import { editWord } from "./word.actions";

jest.mock("../data-access/revision.repository", () => ({
  getRevision: jest.fn(),
  listRevisions: jest.fn(),
  updateRevision: jest.fn(),
}));
jest.mock("./word.actions", () => ({ addWord: jest.fn(), editWord: jest.fn() }));
jest.mock("@/lib/auth-server", () => ({
  verifyRole: jest.fn().mockResolvedValue({ role: "EDITOR", userId: "u1" }),
}));

const pending = {
  id: "rev-1",
  word: "kuduro",
  payload: { word: "kuduro", isEdit: true },
  status: "PENDING" as const,
  authorId: "u2",
  comments: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe("revisions", () => {
  afterEach(() => jest.clearAllMocks());

  it("approves an edit and marks the revision", async () => {
    (getRevision as jest.Mock).mockResolvedValue(pending);
    (editWord as jest.Mock).mockResolvedValue({ success: true });

    const result = await approveRevision("rev-1", true);

    expect(editWord).toHaveBeenCalled();
    expect(updateRevision).toHaveBeenCalledWith("rev-1", { status: "APPROVED" });
    expect(result.success).toBe(true);
  });

  it("refuses a revision that was already processed", async () => {
    (getRevision as jest.Mock).mockResolvedValue({ ...pending, status: "APPROVED" });

    const result = await approveRevision("rev-1", true);

    expect(result.success).toBe(false);
    expect(updateRevision).not.toHaveBeenCalled();
  });

  it("rejects with the moderator comment", async () => {
    const result = await rejectRevision("rev-1", "Falta exemplo de uso");

    expect(updateRevision).toHaveBeenCalledWith("rev-1", {
      status: "REJECTED",
      comments: "Falta exemplo de uso",
    });
    expect(result.success).toBe(true);
  });
});
