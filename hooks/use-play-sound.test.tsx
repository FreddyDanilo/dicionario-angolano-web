import { renderHook } from "@testing-library/react";
import { Volume2Icon } from "lucide-react";
import { usePlaySound } from "./use-play-sound";

describe("usePlaySound", () => {
  it("should initialize with the correct state", () => {
    const { result } = renderHook(() => usePlaySound());

    expect(result.current.isPlaying).toBe(false);
    expect(result.current.volumeLevel).toBe(2);
    expect(result.current.getIcon()).toEqual(
      <Volume2Icon size={22} color="rgb(20,20,20)" />,
    );
  });
});
