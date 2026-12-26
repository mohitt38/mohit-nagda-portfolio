import { Component, lazy, Suspense, useRef, type ReactNode } from "react"
import { useBoxSize, useNear } from "../hooks/useMotion"
import type { SceneInput, SceneName } from "./scenes/Stage"

// Remotion is only downloaded when a scene is about to be seen.
const Stage = lazy(() => import("./scenes/Stage"))

/** If a scene cannot load, the page simply keeps the still version underneath. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

type MotionSceneProps = {
  scene: SceneName
  input?: SceneInput
  className?: string
  /** Called once the scene is on screen, so a still version can step aside. */
  onLive?: () => void
  /** Called when a scene with steps moves on to another step. */
  onStep?: (step: number) => void
  /** Called on every frame with how much of the current step has played, from 0 to 1. */
  onPart?: (part: number) => void
}

/** A Remotion scene that fills its box, plays only while visible and is decoration only. */
export function MotionScene({ scene, input, className, onLive, onStep, onPart }: MotionSceneProps) {
  const box = useRef<HTMLDivElement>(null)
  const size = useBoxSize(box)
  const near = useNear(box)

  return (
    <div ref={box} aria-hidden="true" className={className}>
      {size && size.width > 0 && size.height > 0 && near ? (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Stage height={size.height} input={input} onLive={onLive} onPart={onPart} onStep={onStep} scene={scene} width={size.width} />
          </Suspense>
        </SceneBoundary>
      ) : null}
    </div>
  )
}
