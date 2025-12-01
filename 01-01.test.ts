/**
 * Run:
 * `deno test 01-01.test.ts`
 */

import { assertEquals } from "jsr:@std/assert";
import { calculateZeroTurns } from "./01-01.ts";

Deno.test("test", () => {
  const input = `
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82
`;

 
  const result = calculateZeroTurns(input);

  assertEquals(result, 3);
});
