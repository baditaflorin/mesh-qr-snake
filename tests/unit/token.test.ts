import { describe, expect, it } from "vitest";
import { parseScanPayload } from "@baditaflorin/mesh-common";
import { makeToken, nameInToken } from "../../src/token";

describe("the token in the QR code", () => {
  it("carries room, phone, counter and the name of its owner", () => {
    for (const name of ["Ana", "Mária & Ștefan", "a=b#c"]) {
      const token = makeToken("table-7", "peer-id", 3, ` ${name} `);
      expect(parseScanPayload(token)).toEqual({ roomId: "table-7", peerId: "peer-id", extra: "3" });
      expect(nameInToken(token)).toBe(name);
    }
  });

  it("works without a name, and cuts one that is too long", () => {
    const token = makeToken("table-7", "peer-id", 0, "");
    expect(parseScanPayload(token)?.extra).toBe("0");
    expect(nameInToken(token)).toBe("");
    expect(nameInToken("https://example.com/#r=a&p=b&x=1&n=" + "x".repeat(500))).toHaveLength(32);
  });
});
