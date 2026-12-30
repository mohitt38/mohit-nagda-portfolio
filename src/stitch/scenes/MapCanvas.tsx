import { useId, useMemo } from "react"
import { busLines, mapPlaces, mapSize, type BusLine } from "../../data/busLines"
import { dotsPath, frameMap, pathTo, pointAt, pointDistances, type MapView } from "./mapMath"

const measured = busLines.map((line) => ({ line, distances: pointDistances(line.path) }))
const everyStop = dotsPath([...new Map(busLines.flatMap((line) => line.stops.map((index) => line.path[index])).map((point) => [point.join(), point])).values()])

const labelSides = {
  left: { dx: -11, dy: 4, anchor: "end" },
  right: { dx: 11, dy: 4, anchor: "start" },
  above: { dx: 0, dy: -13, anchor: "middle" },
  below: { dx: 0, dy: 21, anchor: "middle" },
} as const

type Box = { x: number; y: number; width: number; height: number }

/** 1 when two boxes touch, down to 0 when they are 12 px apart. Boxes are given by their middle. */
function overlap(a: Box, b: Box) {
  const gapX = Math.abs(a.x - b.x) - (a.width + b.width) / 2
  const gapY = Math.abs(a.y - b.y) - (a.height + b.height) / 2
  return 1 - Math.min(1, Math.max(0, Math.max(gapX, gapY) / 12))
}

type MapCanvasProps = {
  width: number
  height: number
  left: number
  line: BusLine
  view?: MapView
  /** 0 to 1: how much of the network has been drawn. */
  drawn?: number
  /** 0 to 1: how strongly the ridden line stands out. */
  glow?: number
  /** Distance the bus has ridden. Leave empty for the whole line. */
  ridden?: number
  /** 0 to 1: size of the bus marker. */
  bus?: number
  /** 0 to 1: one beat of the ring around the bus. */
  beat?: number
  tag?: string
  tagShown?: number
  /** 0 to 1 through the repeat: moves the small buses on the other lines. */
  traffic?: number
}

/** The bus map as a plain drawing. The Remotion scene calls it once per frame; without motion it is drawn once. */
export function MapCanvas({ width, height, left, line, view, drawn = 1, glow = 1, ridden, bus = 1, beat = 0, tag, tagShown = 1, traffic }: MapCanvasProps) {
  const grid = useId()
  const frame = frameMap(width, height, left)
  const { x, y, scale } = view ?? frame.whole
  const transform = `translate(${frame.centreX - x * scale} ${frame.centreY - y * scale}) scale(${scale})`
  const toScreen = (px: number, py: number) => [frame.centreX + (px - x) * scale, frame.centreY + (py - y) * scale]

  const active = useMemo(() => measured.find((item) => item.line === line) ?? measured[0], [line])
  const total = active.distances[active.distances.length - 1]
  const distance = ridden ?? total
  const [busX, busY] = toScreen(...pointAt(active.line.path, active.distances, distance))
  const passed = active.line.stops.filter((index) => active.distances[index] <= distance + 0.5).map((index) => active.line.path[index])
  const tagHalf = (tag?.length ?? 0) * 3.8 + 14
  const tagX = Math.min(width - tagHalf - 8, Math.max(left + tagHalf + 8, busX))
  const busBox = { x: busX, y: busY, width: 32, height: 32 }
  const tagBox = { x: tagX, y: busY - 35, width: tagHalf * 2, height: 26 }

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg aria-hidden="true" className="absolute inset-0" fill="none" height={height} width={width}>
        <defs>
          {/* One square is one kilometre. */}
          <pattern height={mapSize.unitsPerKm} id={grid} patternTransform={transform} patternUnits="userSpaceOnUse" width={mapSize.unitsPerKm}>
            <path className="map-grid" d={`M${mapSize.unitsPerKm} 0H0V${mapSize.unitsPerKm}`} strokeWidth={1 / scale} />
          </pattern>
        </defs>
        <rect fill={`url(#${grid})`} height={height} width={width} />
        <g strokeLinecap="round" strokeLinejoin="round" transform={transform}>
          {measured.map((item, index) => {
            const length = item.distances[item.distances.length - 1]
            const part = Math.min(1, Math.max(0, drawn * 1.6 - index * 0.1))
            return part > 0 ? <path key={item.line.id} className="map-line" d={pathTo(item.line.path, item.distances, length * part)} vectorEffect="non-scaling-stroke" /> : null
          })}
          <path className="map-ahead" d={pathTo(active.line.path, active.distances)} opacity={glow * 0.4} vectorEffect="non-scaling-stroke" />
          <path className="map-halo" d={pathTo(active.line.path, active.distances, distance)} opacity={glow * 0.2} vectorEffect="non-scaling-stroke" />
          <path className="map-ridden" d={pathTo(active.line.path, active.distances, distance)} opacity={glow} vectorEffect="non-scaling-stroke" />
          <g opacity={Math.min(1, Math.max(0, drawn * 2.5 - 1.5))}>
            <path className="map-stop-ring" d={everyStop} vectorEffect="non-scaling-stroke" />
            <path className="map-stop" d={everyStop} vectorEffect="non-scaling-stroke" />
          </g>
          <path className="map-stop-passed" d={dotsPath(passed)} opacity={glow} vectorEffect="non-scaling-stroke" />
          {traffic === undefined
            ? null
            : measured.map((item, index) => {
                if (item === active) return null
                const length = item.distances[item.distances.length - 1]
                const along = 0.5 - 0.5 * Math.cos(2 * Math.PI * (traffic + index * 0.37))
                return <path key={item.line.id} className="map-traffic" d={dotsPath([pointAt(item.line.path, item.distances, length * along)])} opacity={0.9} vectorEffect="non-scaling-stroke" />
              })}
        </g>
        <g className="map-places" opacity={Math.min(1, Math.max(0, drawn * 3 - 2))}>
          {mapPlaces.map((place) => {
            if (frame.small && !place.phone) return null
            // On phones a name to the left of its stop would run off the edge.
            const side = labelSides[frame.small && place.side === "left" ? "above" : place.side]
            const [px, py] = toScreen(...place.at)
            const length = place.name.length * 6.4
            const box = { x: px + side.dx + (side.anchor === "start" ? length / 2 : side.anchor === "end" ? -length / 2 : 0), y: py + side.dy - 4, width: length, height: 14 }
            // A name steps aside while the bus or its sign is on top of it.
            const covered = Math.max(overlap(box, busBox) * Math.min(1, bus), tag ? overlap(box, tagBox) * tagShown : 0)
            return (
              <text key={place.name} opacity={1 - covered} textAnchor={side.anchor} x={px + side.dx} y={py + side.dy}>
                {place.name}
              </text>
            )
          })}
        </g>
      </svg>
      {bus > 0 ? (
        <div className="map-bus" style={{ translate: `${busX}px ${busY}px`, scale: bus }}>
          <span className="map-bus-ring" style={{ scale: 1 + beat * 1.2, opacity: 0.5 * (1 - beat) }} />
          <span aria-hidden="true" className="material-symbols-outlined text-[16px]" data-icon="directions_bus" />
        </div>
      ) : null}
      {tag && tagShown > 0 ? (
        <div className="map-tag" style={{ translate: `${tagX}px ${busY - 22 + (1 - tagShown) * 6}px`, opacity: tagShown }}>
          <span>{tag}</span>
        </div>
      ) : null}
    </div>
  )
}
