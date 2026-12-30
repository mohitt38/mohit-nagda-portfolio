import { useMemo } from "react"
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion"
import { busLines, type BusLine } from "../../data/busLines"
import { MapCanvas } from "./MapCanvas"
import { frameMap, pointAt, pointDistances, type MapView } from "./mapMath"
import type { SceneInput } from "./Stage"

/** The network is drawn once in the first seconds. The ride after it repeats. */
export const mapIntro = 2.6

const zoomIn = 1.1
const firstHalt = 0.8
const halt = 0.6
const speed = 105
const lastHalt = 0.8
const zoomOut = 1.5
const look = 2.2
const fadeOut = 0.5

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const
const smooth = Easing.bezier(0.45, 0, 0.25, 1)
const soft = { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }

/** When the bus reaches and leaves each bigger stop, in seconds after the intro. */
function planRide(line: BusLine) {
  const distances = pointDistances(line.path)
  const places = line.halts.map(([stop, name]) => ({ name, distance: distances[line.stops[stop]] }))
  let time = zoomIn
  const halts = places.map((place, index) => {
    if (index > 0) time += Math.min(2.6, Math.max(0.8, (place.distance - places[index - 1].distance) / speed))
    const arrive = time
    time += index === 0 ? firstHalt : index === places.length - 1 ? lastHalt : halt
    return { ...place, arrive, leave: time }
  })
  return { distances, halts, end: time }
}

export function mapSeconds(line: BusLine) {
  return mapIntro + planRide(line).end + zoomOut + look + fadeOut
}

/** Zooms towards `to` without the target drifting across the screen. */
function between(from: MapView, to: MapView, part: number): MapView {
  const scale = from.scale * (to.scale / from.scale) ** part
  const move = Math.abs(to.scale - from.scale) < 0.001 ? part : 1 - (from.scale / scale) * ((to.scale - scale) / (to.scale - from.scale))
  return { x: from.x + (to.x - from.x) * move, y: from.y + (to.y - from.y) * move, scale }
}

export function MapScene({ pick, left }: SceneInput) {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()
  const line = busLines[pick]
  const time = frame / fps - mapIntro
  const { whole, small, width: full } = frameMap(width, height, left)

  const plan = useMemo(() => planRide(line), [line])
  const rideTo = useMemo(() => {
    const times = plan.halts.flatMap((item) => [item.arrive, item.leave])
    const distances = plan.halts.flatMap((item) => [item.distance, item.distance])
    return (seconds: number) => interpolate(seconds, times, distances, { ...clamp, easing: smooth })
  }, [plan])

  const ridden = rideTo(time)
  const end = plan.end

  // The camera looks slightly ahead: it follows the average of where the bus was and will be.
  const close = Math.min(2.1, Math.max(1.2, (full - left) / 380))
  const samples = [-0.6, -0.35, -0.1, 0.15, 0.4, 0.65, 0.9, 1.15].map((shift) => pointAt(line.path, plan.distances, rideTo(time + shift)))
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length
  const follow: MapView = {
    x: mean(samples.map(([x]) => x)),
    y: mean(samples.map(([, y]) => y)),
    // Out of town the stops are far apart, so the camera steps back.
    scale: mean(samples.map(([x]) => interpolate(x, [300, 430], [close, close * 0.68], clamp))),
  }
  const near = interpolate(time, [0, zoomIn + 0.2], [0, 1], { ...clamp, easing: smooth }) - interpolate(time, [end, end + zoomOut], [0, 1], { ...clamp, easing: smooth })
  const fade = interpolate(time, [end + zoomOut + look, end + zoomOut + look + fadeOut], [1, 0], clamp)

  const halted = plan.halts.findLast((item) => time >= item.arrive - 0.45)
  const isLast = halted === plan.halts[plan.halts.length - 1]
  const tagIn = halted ? interpolate(time, [halted.arrive - 0.45, halted.arrive - 0.1], [0, 1], soft) : 0
  const tagOut = halted && !isLast ? interpolate(time, [halted.leave + 0.05, halted.leave + 0.3], [1, 0], clamp) : fade

  return (
    <MapCanvas
      beat={(((time % 1.6) + 1.6) % 1.6) / 1.6}
      bus={time < 0 ? 0 : interpolate(time, [0.15, 0.6], [0, 1], soft) * fade}
      drawn={interpolate(frame / fps, [0.1, mapIntro - 0.3], [0, 1], { ...clamp, easing: smooth })}
      glow={interpolate(time, [0, 0.5], [0, 1], clamp) * fade}
      height={height}
      left={left}
      line={line}
      ridden={ridden}
      tag={halted?.name}
      tagShown={small && isLast && near < 0.5 ? 0 : Math.min(tagIn, tagOut)}
      traffic={time / (end + zoomOut + look + fadeOut)}
      view={between(whole, follow, near)}
      width={width}
    />
  )
}
