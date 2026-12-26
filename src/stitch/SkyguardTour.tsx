import { useState } from "react"
import { useMotionAllowed } from "../hooks/useMotion"
import { MotionScene } from "./MotionScene"
import { skyguardPicture as picture } from "./skyguardPicture"

const steps = [
  { name: "Reading", text: "Temperature 55.4 °C" },
  { name: "Checks", text: "Range • Sudden spike • Frozen value • Dew point • Isolation Forest" },
  { name: "Result", text: "Alert raised, with the reason, a severity level and a suggested value" },
]

/** A real picture of the live dashboard. The camera visits each step while its box lights up. */
export function SkyguardTour({ wide = false }: { wide?: boolean }) {
  const motion = useMotionAllowed()
  const [step, setStep] = useState(-1)

  return (
    <div className={`flex w-full flex-col gap-space-sm rounded-lg bg-surface-container-lowest p-space-md font-mono-meta text-[12px] shadow-inner ${wide ? "" : "lg:w-1/2"}`} data-reveal="right">
      <div className="flex items-center justify-between gap-space-sm pb-space-xs">
        <span className="text-outline">EXAMPLE // SENSOR CHECK</span>
        <span className="text-right text-primary">SAMPLE DATA</span>
      </div>
      <div className="overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-high">
        <div aria-hidden="true" className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] text-on-surface-variant">
          <span className="size-2 rounded-full bg-error/70" />
          <span className="size-2 rounded-full bg-tertiary/70" />
          <span className="size-2 rounded-full bg-primary/70" />
          <span className="ml-2 truncate">skyguardai-live.vercel.app</span>
        </div>
        <div className="relative overflow-hidden">
          <img
            alt="SkyGuard AI live page with a sample fault: 55.4 °C, a serious alert, the checks that flagged it and a suggested value of 31.4 °C"
            className="block h-auto w-full"
            decoding="async"
            height={picture.height}
            loading="lazy"
            src={picture.src}
            width={picture.width}
          />
          {motion ? <MotionScene className="absolute inset-0" onStep={setStep} scene="tour" /> : null}
        </div>
      </div>
      {steps.map((item, index) => (
        <div
          key={item.name}
          className={`flex flex-col gap-1 rounded border-l-2 p-space-sm transition-colors duration-300 ${step === index ? "border-tertiary bg-surface-container-high" : "border-transparent bg-surface-container"}`}
        >
          <span className={`text-[10px] uppercase transition-colors duration-300 ${step === index ? "text-tertiary" : "text-outline"}`}>&gt; {item.name}</span>
          <p className="text-on-surface">{item.text}</p>
        </div>
      ))}
    </div>
  )
}
