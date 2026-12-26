import { useRef, useState } from "react"
import { requests } from "../data/requests"
import { useMotionAllowed } from "../hooks/useMotion"
import { MotionScene } from "./MotionScene"
import { RequestFlow } from "./RequestFlow"

/** Below the intro: pick a project and one request travels through it, from the app to the data and back. */
export function RequestStrip() {
  const motion = useMotionAllowed()
  const tabs = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const [shown, setShown] = useState(0)
  const [picked, setPicked] = useState({ pick: 0, turn: 0 })
  const running = motion && live

  return (
    <div className="req">
      <div className="req-head">
        <h2 className="req-ask" data-reveal="" id="req-label">
          How do my projects work?
        </h2>
        <p className="req-hint" data-reveal="" style={{ "--wait": "90ms" }}>
          <span aria-hidden="true" className="material-symbols-outlined">
            touch_app
          </span>
          <span>Pick one and follow a single request, from the app to the answer.</span>
        </p>
        <div ref={tabs} aria-labelledby="req-label" className="req-tabs" data-running={running || undefined} role="group">
          {requests.map((item, index) => (
            <button
              key={item.name}
              aria-pressed={shown === index}
              className="req-tab"
              onClick={() => {
                setShown(index)
                setPicked(({ turn }) => ({ pick: index, turn: turn + 1 }))
              }}
              type="button"
            >
              <span aria-hidden="true" className="req-tab-icon material-symbols-outlined">
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="req-tab-name">{item.name}</span> <span className="req-tab-kind">{item.kind}</span>
              </span>
              <span aria-hidden="true" className="req-tab-time" />
            </button>
          ))}
        </div>
      </div>
      <div
        aria-label={`How ${requests[shown].name} answers a request: ${requests[shown].steps.map((step) => `${step.title} (${step.tech})`).join(", ")}, then back to the user.`}
        className="req-stage"
        role="img"
      >
        <div aria-hidden="true" className="req-line" />
        <div className={running ? "invisible" : undefined}>
          <RequestFlow done={motion ? 0 : 1} lit={motion ? [1, 0, 0, 0] : undefined} request={requests[shown]} />
        </div>
        {motion ? (
          <MotionScene
            className="absolute inset-0"
            input={{ ...picked, left: 0 }}
            onLive={() => setLive(true)}
            onPart={(part) => tabs.current?.style.setProperty("--part", part.toFixed(4))}
            onStep={setShown}
            scene="flow"
          />
        ) : null}
      </div>
    </div>
  )
}
