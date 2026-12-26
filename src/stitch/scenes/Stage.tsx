import { Player, type PlayerRef } from "@remotion/player"
import { useEffect, useEffectEvent, useRef, useState, type ComponentType } from "react"
import { busLines } from "../../data/busLines"
import { FlowScene, flowSeconds, requestAt, requestSeconds } from "./FlowScene"
import { MapScene, mapIntro, mapSeconds } from "./MapScene"
import { TourScene, tourSeconds, tourStepAt } from "./TourScene"

export type SceneName = "flow" | "map" | "tour"

export type SceneInput = {
  /** What the visitor picked: a project in the flow, a bus line on the map. */
  pick: number
  /** Goes up with every click, so picking the same one again starts it over. */
  turn?: number
  /** Width the map keeps free for the text beside it. */
  left: number
}

type Scene = {
  component: ComponentType<SceneInput>
  seconds: (input: SceneInput) => number
  /** The first seconds play once. After that the scene repeats from here. */
  repeatFrom: number
  /** Where a newly picked item starts, when that is not the repeat point. */
  startOf?: (input: SceneInput) => number
  /** How much of the scene must be on screen before it plays. */
  visible: number
  stepAt?: (seconds: number) => number
  /** How much of the current step has played, from 0 to 1. */
  partAt?: (seconds: number) => number
}

const scenes: Record<SceneName, Scene> = {
  flow: { component: FlowScene, seconds: () => flowSeconds, repeatFrom: 0, startOf: ({ pick }) => pick * requestSeconds, visible: 0.2, stepAt: requestAt, partAt: (seconds) => (seconds % requestSeconds) / requestSeconds },
  map: { component: MapScene, seconds: ({ pick }) => mapSeconds(busLines[pick]), repeatFrom: mapIntro, visible: 0.4 },
  tour: { component: TourScene, seconds: () => tourSeconds, repeatFrom: 0, visible: 0.4, stepAt: tourStepAt },
}

const noInput: SceneInput = { pick: 0, left: 0 }

type StageProps = {
  scene: SceneName
  width: number
  height: number
  input?: SceneInput
  onLive?: () => void
  onStep?: (step: number) => void
  onPart?: (part: number) => void
}

export default function Stage({ scene, width, height, input = noInput, onLive, onStep, onPart }: StageProps) {
  const player = useRef<PlayerRef>(null)
  const { component, seconds, repeatFrom, startOf, visible, stepAt, partAt } = scenes[scene]
  // Phones get half the frames, which keeps scrolling smooth and saves battery.
  const fps = width < 640 ? 30 : 60
  const repeatFrame = Math.round(repeatFrom * fps)
  const [introDone, setIntroDone] = useState(repeatFrom === 0)
  const choice = `${input.pick}/${input.turn ?? 0}`
  const shownChoice = useRef(choice)
  const choiceFrame = startOf ? Math.ceil(startOf(input) * fps) : repeatFrame
  // The visitor may have picked a project before the player was loaded.
  const [firstFrame] = useState(startOf ? choiceFrame : 0)

  const started = useEffectEvent(() => onLive?.())
  const stepped = useEffectEvent((step: number) => onStep?.(step))
  const played = useEffectEvent((part: number) => onPart?.(part))

  useEffect(() => {
    const current = player.current
    const node = current?.getContainerNode()
    if (!current || !node) return
    started()

    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) current.play()
        else current.pause()
      },
      { threshold: visible },
    )
    watch.observe(node)

    let step = -1
    const follow = ({ detail }: { detail: { frame: number } }) => {
      if (detail.frame >= repeatFrame) setIntroDone(true)
      if (partAt) played(partAt(detail.frame / fps))
      const next = stepAt?.(detail.frame / fps) ?? -1
      if (next === step) return
      step = next
      stepped(next)
    }
    current.addEventListener("frameupdate", follow)
    return () => {
      watch.disconnect()
      current.removeEventListener("frameupdate", follow)
    }
  }, [fps, partAt, repeatFrame, stepAt, visible])

  // A newly picked line or project starts straight away.
  useEffect(() => {
    if (shownChoice.current === choice) return
    shownChoice.current = choice
    player.current?.seekTo(choiceFrame)
    player.current?.play()
  }, [choice, choiceFrame])

  return (
    <Player
      ref={player}
      acknowledgeRemotionLicense
      clickToPlay={false}
      component={component}
      compositionHeight={height}
      compositionWidth={width}
      controls={false}
      doubleClickToFullscreen={false}
      durationInFrames={Math.round(seconds(input) * fps)}
      fps={fps}
      // The loop starts after the opening part, once that has been shown.
      inFrame={introDone && repeatFrame > 0 ? repeatFrame : null}
      initialFrame={firstFrame}
      initiallyMuted
      inputProps={input}
      logLevel="error"
      loop
      numberOfSharedAudioTags={0}
      spaceKeyToPlayOrPause={false}
      style={{ width, height }}
    />
  )
}
