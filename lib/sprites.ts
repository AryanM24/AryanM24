// Panda sprites. K dark fur, W white fur, e eye shine, n nose, m open mouth.
// Walk/sniff are side views facing right; sit/eat/sleep face the viewer.

export const WALK_A = [
  "...........KK...KK..",
  "...........KKWWWKK..",
  "..........WWWWWWWWW.",
  "..........WWWWWKKWWW",
  "..........WWWWKeKWWW",
  "..........WWWWWKKWWn",
  "..WWWWWWWKKWWWWWWW..",
  ".WWWWWWWWKKKWWWWW...",
  "WWWWWWWWWKKKK.......",
  ".WWWWWWWWKKKK.......",
  ".KKKWWWWKKKK........",
  ".KKK....KKK.........",
  ".KKK....KKK.........",
]
export const WALK_B = [...WALK_A.slice(0, 11), "..KKK..KKK..........", "..KK....KK.........."]
// head dipped a row to sniff the bamboo
export const SNIFF = WALK_A.map((r, y) => (y === 0 ? r.slice(0, 10) + ".........." : r.slice(0, 10) + WALK_A[y - 1].slice(10)))

export const SIT = [
  "..KKK......KKK..",
  ".KKKKK....KKKKK.",
  ".KKKWWWWWWWWKKK.",
  "..KWWWWWWWWWWK..",
  ".WWWWWWWWWWWWWW.",
  ".WWKKKWWWWKKKWW.",
  "WWKKeKWWWWKeKKWW",
  "WWKKKWWWWWWKKKWW",
  ".WWWWWWnnWWWWWW.",
  "..WWWWWWWWWWWW..",
  "...KKKKKKKKKK...",
  "..KKKWWWWWWKKK..",
  ".KKKWWWWWWWWKKK.",
  ".KKWWWWWWWWWWKK.",
  "..WWWWWWWWWWWW..",
  ".KKKKWWWWWWKKKK.",
  ".KKKK......KKKK.",
]
export const BLINK = SIT.map((r, y) => (y === 6 ? "WWKKKKWWWWKKKKWW" : r))
// paws meet in the middle to hold the bamboo; mouth opens and closes to chew
export const EAT_A = SIT.map((r, y) => (y === 11 ? "..KWWWKKKKWWWK.." : y === 12 ? ".KWWWWKKKKWWWWK." : r))
export const EAT_B = EAT_A.map((r, y) => (y === 9 ? "..WWWWWmmWWWWW.." : r))
// head drooped one row, eyes shut
export const SLEEP = SIT.map((r, y) => (y === 0 ? "................" : y <= 9 ? (y === 7 ? "WWKKKKWWWWKKKKWW" : SIT[y - 1]) : r)).map((r, y) =>
  y === 7 ? "WWKKKKWWWWKKKKWW" : r,
)

export const FUR: Record<string, string> = { K: "#363834", W: "#f2efe6", e: "#f2efe6", n: "#121512", m: "#121512" }

export const ZZZ = ["####", "..#.", ".#..", "####"]
