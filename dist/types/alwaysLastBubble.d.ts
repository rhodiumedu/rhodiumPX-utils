import type { rhodiumPXClient } from "@mercuryworkshop/rhodiumPX";
export declare function setupAlwaysLastBubble(client: rhodiumPXClient, whatToCapture: string[]): <T extends Event>(target: EventTarget, eventName: string, listener: (e: T) => void) => void;
export type AddAlwaysLastEventListener = ReturnType<typeof setupAlwaysLastBubble>;
