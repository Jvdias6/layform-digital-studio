import { describe, expect, it } from "vitest";
import { whatsappUrl } from "@/lib/site";

describe("whatsappUrl", () => {
  it("builds a wa.me link from a formatted number and encodes the message", () => {
    expect(whatsappUrl("+55 (11) 99999-8888", "Olá, LAYFORM!")).toBe(
      "https://wa.me/5511999998888?text=Ol%C3%A1%2C%20LAYFORM!",
    );
  });
});
