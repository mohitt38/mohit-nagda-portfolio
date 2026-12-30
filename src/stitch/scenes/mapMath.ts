import { mapSize, type MapPoint } from "../../data/busLines"

/** Distance from the start of the line to each of its points. */
export function pointDistances(path: readonly MapPoint[]) {
  let total = 0
  return path.map(([x, y], index) => {
    if (index > 0) total += Math.hypot(x - path[index - 1][0], y - path[index - 1][1])
    return total
  })
}

function legAt(distances: number[], distance: number) {
  const next = distances.findIndex((value) => value >= distance)
  return next === -1 ? distances.length - 1 : Math.max(1, next)
}

/** The point a bus has reached after riding `distance` along the line. */
export function pointAt(path: readonly MapPoint[], distances: number[], distance: number): MapPoint {
  const next = legAt(distances, distance)
  const [ax, ay] = path[next - 1]
  const [bx, by] = path[next]
  const length = distances[next] - distances[next - 1] || 1
  const part = Math.min(1, Math.max(0, (distance - distances[next - 1]) / length))
  return [ax + (bx - ax) * part, ay + (by - ay) * part]
}

/** The line as SVG path data, cut off after `distance`. */
export function pathTo(path: readonly MapPoint[], distances: number[], distance = Infinity) {
  if (distance >= distances[distances.length - 1]) return `M${path.map((point) => point.join(" ")).join("L")}`
  const next = legAt(distances, distance)
  return `M${[...path.slice(0, next), pointAt(path, distances, distance)].map((point) => point.join(" ")).join("L")}`
}

/** Stops as dots that keep their size at any zoom: very short strokes with round ends. */
export function dotsPath(points: readonly MapPoint[]) {
  return points.map(([x, y]) => `M${x} ${y}h.01`).join("")
}

/** Map point in the middle of the free area, and how many pixels one map unit takes. */
export type MapView = { x: number; y: number; scale: number }

export type MapFrame = { left: number; width: number; centreX: number; centreY: number; small: boolean; whole: MapView }

/** Where the map sits in its box, with room for names at the edges and text on the left. */
export function frameMap(width: number, height: number, left: number): MapFrame {
  const free = width - left
  const small = free < 560
  const side = small ? 22 : 40
  const top = small ? 46 : 66
  const bottom = small ? 22 : 40
  const scale = Math.min((free - side * 2) / mapSize.width, (height - top - bottom) / mapSize.height)
  return {
    left,
    width,
    centreX: left + free / 2,
    centreY: top + (height - top - bottom) / 2,
    small,
    whole: { x: mapSize.width / 2, y: mapSize.height / 2, scale },
  }
}
