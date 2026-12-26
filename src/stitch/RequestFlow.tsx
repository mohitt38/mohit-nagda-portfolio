import type { ProjectRequest } from "../data/requests"

type Four = readonly [number, number, number, number]

type RequestFlowProps = {
  request: ProjectRequest
  /** 0 to 1 for each step: how far it is switched on. */
  lit?: Four
  /** 0 to 1: the answer is back. */
  done?: number
  /** 0 to 1 for each step: one ring that spreads when the request arrives. */
  rings?: Four
}

const allOn: Four = [1, 1, 1, 1]
const none: Four = [0, 0, 0, 0]

/** Four parts of a system and what each one does with a request. Drawn once without motion, or once per frame by FlowScene. */
export function RequestFlow({ request, lit = allOn, done = 1, rings = none }: RequestFlowProps) {
  const now = done > 0 ? 4 : lit.findLastIndex((value) => value > 0)
  const step = request.steps[Math.min(3, Math.max(0, now))]

  return (
    <div className="req-body">
      <div className="req-steps">
        {request.steps.map((item, index) => (
          <div key={item.title} className="req-step">
            <span className="req-tile">
              <span aria-hidden="true" className="material-symbols-outlined" data-icon={item.icon} />
              <span className="req-tile-on" style={{ opacity: lit[index] }}>
                <span aria-hidden="true" className="material-symbols-outlined" data-icon={item.icon} />
              </span>
              {index === 0 ? (
                <span className="req-tile-on req-tile-done" style={{ opacity: done }}>
                  <span aria-hidden="true" className="material-symbols-outlined" data-icon="check" />
                </span>
              ) : null}
              {rings[index] > 0 && rings[index] < 1 ? <span className="req-ring" style={{ scale: 1 + rings[index] * 0.7, opacity: 0.7 * (1 - rings[index]) }} /> : null}
            </span>
            <span className="req-title" style={{ opacity: 0.68 + 0.32 * lit[index] }}>
              {item.title}
            </span>
            <span className="req-tech">{item.tech}</span>
            <span className="req-text" style={{ opacity: lit[index], translate: `0 ${(1 - lit[index]) * 6}px` }}>
              {item.text}
            </span>
          </div>
        ))}
      </div>
      <p className="req-now" style={{ opacity: now === 4 ? done : lit[Math.max(0, now)] }}>
        <span className={`req-code ${now === 4 ? "req-code-done" : ""}`}>{now === 4 ? "200 OK" : `${step.title}: ${step.tech}`}</span>
        <span>{now === 4 ? request.reply : step.text}</span>
      </p>
      <p className="req-reply">
        <span className="relative">
          <span className="req-code" style={{ opacity: 1 - done }}>
            GET
          </span>
          <span className="req-code req-code-done absolute top-0 left-0" style={{ opacity: done }}>
            200 OK
          </span>
        </span>
        <span className="relative">
          <span className="absolute top-0 left-0 whitespace-nowrap text-outline" style={{ opacity: 1 - done }}>
            On its way through the stack
          </span>
          <span style={{ opacity: done }}>{request.reply}</span>
        </span>
      </p>
      <div className="req-card">
        <span className="req-card-on" style={{ opacity: done }} />
        <div className="req-card-head">
          <span className="relative">
            <span className="req-code" style={{ opacity: 1 - done }}>
              GET
            </span>
            <span className="req-code req-code-done absolute top-0 left-0" style={{ opacity: done }}>
              200 OK
            </span>
          </span>
          <span>THE ANSWER</span>
        </div>
        <div className="req-card-text">
          <span className="absolute top-0 left-0 text-outline" style={{ opacity: 1 - done }}>
            On its way through the stack
          </span>
          <span style={{ opacity: done }}>{request.reply}</span>
        </div>
      </div>
    </div>
  )
}
