import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion"
import { requests } from "../../data/requests"
import { RequestFlow } from "../RequestFlow"

const appear = 0.5
const firstHold = 1.3
const move = 0.8
const hold = 0.75
const lastHold = 0.9
const back = 0.95
const answer = 2.9
const leave = 0.4

/** When the request reaches each of the four parts, in seconds. */
const arrive = [0.1, appear + firstHold + move, appear + firstHold + 2 * move + hold, appear + firstHold + 3 * move + 2 * hold] as const
const turn = arrive[3] + lastHold
const home = turn + back

/** One project, from the question to the answer. */
export const requestSeconds = home + answer + leave
export const flowSeconds = requestSeconds * requests.length
export const requestAt = (seconds: number) => Math.min(requests.length - 1, Math.floor(seconds / requestSeconds))

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const
const glide = Easing.bezier(0.5, 0, 0.2, 1)
const soft = { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }

/** Wide screens end the line in an answer card. Below that the answer goes back to the first tile. */
const cardWidth = (width: number) => (width < 1024 ? 0 : width < 1280 ? 250 : 310)

/** Middle of the four tiles, or the edge of the answer card for number 4. The same places index.css gives them. */
function placeX(width: number, index: number) {
  const gutter = width < 1024 ? 16 : 24
  const inner = Math.min(width, 1280) - gutter * 2
  const left = (width - inner) / 2
  const steps = inner - cardWidth(width)
  return index === 4 ? left + steps : left + (index * steps) / 4 + (width < 640 ? 22 : 24)
}

/** A request leaves the app, passes the backend, the data and the AI, and ends as an answer for the user. */
export function FlowScene() {
  const frame = useCurrentFrame()
  const { fps, width } = useVideoConfig()
  const index = requestAt(frame / fps)
  const time = frame / fps - index * requestSeconds

  const card = cardWidth(width) > 0
  const [first, second, third, last] = [0, 1, 2, 3].map((place) => placeX(width, place))
  const end = card ? placeX(width, 4) : first
  const x = (seconds: number) =>
    interpolate(seconds, [arrive[1] - move, arrive[1], arrive[2] - move, arrive[2], arrive[3] - move, arrive[3], turn, home], [first, second, second, third, third, last, last, end], {
      ...clamp,
      easing: glide,
    })

  const fade = interpolate(time, [requestSeconds - leave, requestSeconds - 0.05], [1, 0], clamp)
  const on = (at: number, length: number) => interpolate(time, [at - 0.12, at + length], [0, 1], soft) * fade
  const lit = [on(arrive[0], appear), on(arrive[1], 0.45), on(arrive[2], 0.45), on(arrive[3], 0.45)] as const
  const ring = (at: number) => interpolate(time, [at - 0.1, at + 0.75], [0, 1], clamp)
  const rings = [ring(time < turn || card ? arrive[1] - move - 0.3 : home), ring(arrive[1]), ring(arrive[2]), ring(arrive[3])] as const

  const now = x(time)
  const speed = Math.abs(x(time + 1 / 60) - x(time - 1 / 60)) * 30
  const returning = time > turn
  const furthest = returning && !card ? last : now
  const tail = Math.min(Math.abs(now - (returning ? last : first)), speed * 0.22)
  // The tail is always behind the dot.
  const backwards = returning && !card

  return (
    <AbsoluteFill>
      <div className="req-lit" style={{ left: first, width: Math.max(0, furthest - first), opacity: fade }} />
      <div className={`req-tail ${backwards ? "req-tail-back" : returning ? "req-tail-answer" : ""}`} style={{ left: backwards ? now : now - tail, width: tail }} />
      <div className={`req-packet ${returning ? "req-packet-back" : ""}`} style={{ translate: `${now}px 0`, opacity: interpolate(speed, [4, 40], [0, 1], clamp) }} />
      <RequestFlow done={on(home, 0.4)} lit={lit} request={requests[index]} rings={rings} />
    </AbsoluteFill>
  )
}
