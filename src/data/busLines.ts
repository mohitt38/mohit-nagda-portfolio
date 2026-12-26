export type MapPoint = readonly [number, number]

export type BusLine = {
  id: string
  code: string
  name: string
  /** Stops in riding order, as points on the flat map below. */
  path: readonly MapPoint[]
  /** Bigger stops where the animated bus halts: position in the path and the name to show. */
  halts: readonly (readonly [number, string])[]
}

/**
 * Seven of UDR GO's 21 routes, the ones whose stops have a saved location.
 * The real positions are flattened to a small map: 35 units are about 1 km.
 */
export const mapSize = { width: 840, height: 549, unitsPerKm: 35 }

export const busLines: readonly BusLine[] = [
  {
    id: "r1",
    code: "R1",
    name: "Balicha → Badgaon",
    path: [[55, 548], [89, 504], [97, 487], [104, 476], [113, 455], [118, 444], [124, 421], [139, 390], [145, 364], [146, 352], [153, 343], [163, 339], [170, 306], [159, 293], [158, 279], [158, 269], [155, 259], [162, 242], [154, 229], [147, 228], [141, 210], [132, 179], [130, 154], [131, 138], [133, 129], [122, 112], [114, 100], [105, 69]],
    halts: [[0, "Balicha"], [7, "Sector 13"], [11, "City Railway Station"], [13, "Surajpol"], [15, "Delhi Gate"], [20, "Sukhadia Circle"], [27, "Badgaon"]],
  },
  {
    id: "r2",
    code: "R2",
    name: "Badgaon → Titardi",
    path: [[104, 69], [114, 100], [122, 112], [133, 128], [132, 137], [130, 154], [132, 179], [141, 210], [147, 228], [141, 230], [136, 247], [151, 252], [155, 259], [158, 268], [158, 278], [161, 292], [169, 297], [212, 292], [230, 288], [248, 284], [255, 304], [261, 320], [279, 330], [276, 339], [274, 348], [259, 347], [246, 343], [241, 347], [231, 366], [225, 379], [207, 386], [216, 388], [215, 394], [209, 411], [198, 413], [201, 429], [210, 455]],
    halts: [[0, "Badgaon"], [6, "Fatehpura"], [10, "Chetak Circle"], [13, "Delhi Gate"], [15, "Surajpol"], [19, "Sevashram"], [28, "Sector 6"], [36, "Titardi"]],
  },
  {
    id: "r3-depot",
    code: "R3",
    name: "Rampura → Depot",
    path: [[0, 276], [29, 274], [62, 275], [84, 256], [93, 254], [104, 238], [123, 249], [136, 248], [151, 252], [155, 258], [158, 268], [161, 292], [177, 292], [212, 292], [247, 283], [231, 366], [207, 386], [202, 412]],
    halts: [[0, "Rampura"], [2, "Mallatalai"], [5, "Fateh Sagar"], [7, "Chetak Circle"], [10, "Delhi Gate"], [11, "Surajpol"], [14, "Sevashram"], [17, "City Bus Depot"]],
  },
  {
    id: "r3-dabok",
    code: "R3",
    name: "Depot → Dabok",
    path: [[202, 412], [207, 386], [231, 366], [247, 283], [261, 276], [287, 271], [338, 251], [362, 244], [420, 231], [440, 232], [523, 200], [557, 185], [590, 176], [624, 157], [714, 129], [752, 117]],
    halts: [[0, "City Bus Depot"], [3, "Sevashram"], [6, "Pratap Nagar"], [9, "Pacific University"], [12, "Debari"], [14, "Geetanjali College"], [15, "Dabok"]],
  },
  {
    id: "r4",
    code: "R4",
    name: "Balicha → Amberi",
    path: [[57, 549], [89, 503], [119, 444], [124, 421], [139, 390], [146, 368], [171, 369], [196, 388], [207, 386], [225, 379], [231, 366], [241, 347], [247, 328], [248, 284], [261, 276], [287, 271], [311, 261], [336, 250], [294, 191], [288, 185], [211, 108], [225, 63], [239, 0]],
    halts: [[0, "Balicha"], [4, "Sector 13"], [8, "Sector 8"], [13, "Sevashram"], [17, "Pratap Nagar"], [20, "Bhuvana Circle"], [22, "Amberi"]],
  },
  {
    id: "r5",
    code: "R5",
    name: "Depot → Chungi Naka",
    path: [[202, 412], [121, 428], [119, 444], [121, 428], [124, 421], [139, 390], [145, 364], [146, 352], [163, 339], [170, 306], [159, 293], [158, 279], [158, 269], [155, 259], [168, 264], [192, 265], [206, 264], [217, 257], [239, 249], [264, 242], [258, 254], [249, 260], [260, 276], [248, 284], [255, 304], [248, 328], [240, 347], [231, 366], [249, 370], [226, 381], [197, 387], [214, 394], [198, 413], [169, 419], [157, 438], [137, 443], [119, 444]],
    halts: [[0, "City Bus Depot"], [4, "Govardhan Vilas"], [8, "City Railway Station"], [10, "Surajpol"], [12, "Delhi Gate"], [17, "100 Feet Road"], [22, "Thokar"], [32, "Savina"], [36, "Chungi Naka"]],
  },
  {
    id: "r7",
    code: "R7",
    name: "Chetak Circle → Airport",
    path: [[136, 247], [151, 252], [155, 258], [158, 268], [161, 292], [177, 292], [212, 292], [247, 283], [261, 276], [287, 271], [338, 251], [362, 244], [420, 231], [440, 232], [523, 200], [557, 185], [590, 176], [624, 157], [714, 129], [752, 117], [796, 115], [837, 117], [840, 134]],
    halts: [[0, "Chetak Circle"], [3, "Delhi Gate"], [4, "Surajpol"], [7, "Sevashram"], [10, "Pratap Nagar"], [16, "Debari"], [18, "Geetanjali College"], [22, "Maharana Pratap Airport"]],
  },
]

/** Names printed on the map. `phone` marks the few that still fit on a small screen. */
export const mapPlaces: readonly { name: string; at: MapPoint; side: "left" | "right" | "above" | "below"; phone?: boolean }[] = [
  { name: "Amberi", at: [239, 0], side: "right", phone: true },
  { name: "Badgaon", at: [104, 69], side: "left", phone: true },
  { name: "Rampura", at: [0, 276], side: "below" },
  { name: "Balicha", at: [56, 549], side: "right", phone: true },
  { name: "Titardi", at: [210, 455], side: "right" },
  { name: "Pratap Nagar", at: [337, 250], side: "below" },
  { name: "Debari", at: [590, 176], side: "below" },
  { name: "Airport", at: [840, 134], side: "below", phone: true },
]
