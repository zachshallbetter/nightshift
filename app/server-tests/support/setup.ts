import { afterEach } from "vitest";
import { runningServers } from "./server.js";

// A failed test shows what each server it left running wrote to its error stream: the cause of a
// refusal or a timeout is often only there.
afterEach(({ task }) => {
  if (task.result?.state !== "fail") return;
  for (const server of runningServers) {
    const log = server.log().trim();
    if (log !== "") console.error(`ns ui at ${server.url} wrote:\n${log}`);
  }
});
