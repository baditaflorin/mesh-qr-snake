import { makeScanPayload } from "@baditaflorin/mesh-common";

const NAME_LENGTH = 32;

/** The link in the QR code: `#r=<room>&p=<peerId>&x=<counter>&n=<name>`. The name travels with it,
 * because between two phones without internet nothing else does. */
export function makeToken(roomId: string, peerId: string, counter: number, name: string): string {
  const token = makeScanPayload(roomId, peerId, String(counter));
  const trimmed = name.trim().slice(0, NAME_LENGTH);
  return trimmed ? `${token}&${new URLSearchParams({ n: trimmed })}` : token;
}

/** The name in a scanned link, or "" if the phone before has none. */
export function nameInToken(token: string): string {
  const params = new URLSearchParams(token.slice(token.indexOf("#") + 1));
  return (params.get("n") ?? "").trim().slice(0, NAME_LENGTH);
}
