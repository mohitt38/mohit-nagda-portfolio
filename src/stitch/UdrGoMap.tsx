import { useRef, useState } from "react"
import { busLines } from "../data/busLines"
import { useBoxSize, useMotionAllowed } from "../hooks/useMotion"
import { CountUp } from "./CountUp"
import { MotionScene } from "./MotionScene"
import { MapCanvas } from "./scenes/MapCanvas"

/** Width of the text column that lies over the map on wide screens. */
const columnWidth = 350

/** Udaipur's bus lines with a small bus riding the picked one. */
export function UdrGoMap() {
  const box = useRef<HTMLDivElement>(null)
  const size = useBoxSize(box)
  const motion = useMotionAllowed()
  const [live, setLive] = useState(false)
  const [picked, setPicked] = useState(busLines.length - 1)
  const line = busLines[picked]
  const left = size && size.width >= 900 ? columnWidth : 0

  return (
    <div className="relative flex flex-col overflow-hidden rounded-lg bg-surface-container-lowest shadow-inner lg:h-[470px]" data-reveal="">
      <div
        ref={box}
        aria-label={`Map of seven bus lines in Udaipur. A bus rides line ${line.code}, ${line.name}.`}
        className="relative h-[270px] w-full sm:h-[400px] lg:absolute lg:inset-0 lg:h-full"
        role="img"
      >
        {size && !(motion && live) ? <MapCanvas bus={motion ? 0 : 1} glow={motion ? 0 : 1} height={size.height} left={left} line={line} tag={motion ? undefined : line.halts[line.halts.length - 1][1]} width={size.width} /> : null}
        {motion ? <MotionScene className="absolute inset-0" input={{ pick: picked, left }} onLive={() => setLive(true)} scene="map" /> : null}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[390px] bg-linear-to-r from-surface-container-lowest from-88% to-transparent lg:block" />
      <div className="relative flex flex-col gap-space-md p-space-lg lg:h-full lg:w-[350px] lg:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-mono-meta text-mono-meta text-outline uppercase">Coverage</span>
          <span className="font-headline-lg text-[26px] leading-[34px] font-medium tracking-[-0.02em] whitespace-nowrap text-on-surface">
            <CountUp value="21" /> routes, <CountUp value="250" />+ stops
          </span>
        </div>
        <div aria-label="Pick a line and the bus rides it" className="flex flex-col gap-space-sm" role="group">
          <span className="font-mono-meta text-mono-meta text-outline uppercase">Pick a line and the bus rides it</span>
          <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
            {busLines.map((item, index) => {
              const on = index === picked
              return (
                <button
                  key={item.id}
                  aria-pressed={on}
                  className={`flex min-h-8 items-center gap-2 rounded px-2 py-0.5 text-left text-[13px] leading-[18px] transition-colors last:col-span-2 lg:last:col-span-1 ${
                    on ? "bg-surface-container-highest text-on-surface" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                  }`}
                  onClick={() => setPicked(index)}
                  type="button"
                >
                  <span className={`shrink-0 rounded px-1.5 font-mono-meta text-[11px] font-medium ${on ? "bg-tertiary text-on-tertiary" : "bg-surface-container-highest text-on-surface"}`}>{item.code}</span>
                  <span>{item.name}</span>
                </button>
              )
            })}
          </div>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">Seven of the 21 routes, drawn from the stop locations saved in the app.</p>
      </div>
    </div>
  )
}
