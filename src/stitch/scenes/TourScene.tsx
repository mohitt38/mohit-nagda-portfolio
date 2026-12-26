import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion"
import { skyguardPicture as picture } from "../skyguardPicture"

/** Parts of the picture the camera visits: x, y, width, height. Step is the text box that lights up beside it. */
const shots = [
  { step: -1, at: [0, 0, picture.width, picture.height], hold: 1.8 },
  { step: 0, at: [52, 343, 294, 82], hold: 2.4 },
  { step: 1, at: [62, 716, 404, 190], hold: 2.8 },
  { step: 2, at: [62, 462, 640, 172], hold: 2.6 },
  { step: 2, at: [62, 898, 580, 98], hold: 2.6 },
] as const

const move = 1

const starts = shots.map((_, index) => shots.slice(0, index).reduce((sum, shot) => sum + shot.hold + move, 0))

export const tourSeconds = shots.reduce((sum, shot) => sum + shot.hold + move, 0)

export function tourStepAt(seconds: number) {
  const index = starts.findLastIndex((start) => seconds >= start - move * 0.4)
  return shots[Math.max(0, index)].step
}

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const
const glide = { ...clamp, easing: Easing.bezier(0.5, 0, 0.2, 1) }

/** A slow camera tour over the real SkyGuard dashboard. */
export function TourScene() {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()
  const time = frame / fps

  const views = [...shots, shots[0]].map(({ at: [x, y, w, h] }) => {
    const whole = w === picture.width
    const margin = whole ? 0 : 44
    const scale = whole ? width / picture.width : Math.min(1.2, width / (w + margin * 2), height / (h + margin * 2))
    const halfX = width / 2 / scale
    const halfY = height / 2 / scale
    return {
      zoom: Math.log(scale),
      x: Math.min(picture.width - halfX, Math.max(halfX, x + w / 2)),
      y: Math.min(picture.height - halfY, Math.max(halfY, y + h / 2)),
    }
  })
  const times = [...starts, tourSeconds].flatMap((start, index) => (index === shots.length ? [start] : [start, start + shots[index].hold]))
  const track = (pick: (view: (typeof views)[number]) => number) =>
    interpolate(time, times, views.flatMap((view, index) => (index === shots.length ? [pick(view)] : [pick(view), pick(view)])), glide)

  const scale = Math.exp(track((view) => view.zoom))
  const left = width / 2 - track((view) => view.x) * scale
  const top = height / 2 - track((view) => view.y) * scale

  return (
    <AbsoluteFill className="overflow-hidden">
      <img
        alt=""
        src={picture.src}
        style={{
          position: "absolute",
          maxWidth: "none",
          width: picture.width,
          height: picture.height,
          transformOrigin: "0 0",
          transform: `translate(${left}px, ${top}px) scale(${scale})`,
          willChange: "transform",
        }}
      />
      {shots.map(({ step, at: [x, y, w, h], hold }, index) => {
        if (step < 0) return null
        const start = starts[index]
        const shown = Math.min(interpolate(time, [start - 0.25, start + 0.2], [0, 1], clamp), interpolate(time, [start + hold - 0.1, start + hold + 0.25], [1, 0], clamp))
        if (shown <= 0) return null
        return (
          <div
            key={start}
            className="tour-ring"
            style={{ left: left + x * scale, top: top + y * scale, width: w * scale, height: h * scale, opacity: shown }}
          />
        )
      })}
    </AbsoluteFill>
  )
}
